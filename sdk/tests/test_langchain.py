"""
Tests for LangChain integration.
"""

import pytest

pytest.importorskip("langchain_core", reason="install the [langchain] extra to run these")
from datetime import datetime
from unittest.mock import MagicMock

from aegistrace import TraceLog
from aegistrace.interceptors import AegisLangChainCallback

def test_langchain_callback_llm_events():
    """Verify that LLM events are correctly captured in the trace."""
    trace = TraceLog(agent_id="test_agent", prompt_received="What is 2+2?")
    callback = AegisLangChainCallback(trace)

    # 1. Simulate LLM Start
    callback.on_llm_start(
        serialized={"name": "gpt-4-turbo"},
        prompts=["What is 2+2?"],
        run_id="run1"
    )
    
    assert trace.model_used == "gpt-4-turbo"
    assert len(trace.reasoning_chain) == 1
    assert "LLM call to gpt-4-turbo" in trace.reasoning_chain[0]
    assert len(trace.actions_taken) == 1
    assert trace.actions_taken[0].action_type == "llm_call"
    assert trace.actions_taken[0].target == "gpt-4-turbo"

    # 2. Simulate LLM End
    # Create a mock response object that has .generations
    mock_response = MagicMock()
    mock_generation = MagicMock()
    mock_generation.text = "The answer is 4."
    mock_response.generations = [[mock_generation]]
    
    callback.on_llm_end(response=mock_response)
    
    assert len(trace.reasoning_chain) == 2
    assert "LLM response received: The answer is 4." in trace.reasoning_chain[1]

def test_langchain_callback_tool_events():
    """Verify that tool usage is captured."""
    trace = TraceLog(agent_id="test_agent", prompt_received="Check weather")
    callback = AegisLangChainCallback(trace)

    # 1. Simulate Tool Start
    callback.on_tool_start(
        serialized={"name": "weather_api"},
        input_str="London",
        run_id="run2"
    )
    
    assert "weather_api" in trace.tools_invoked
    assert any("Tool invoked: weather_api" in r for r in trace.reasoning_chain)

    # 2. Simulate Tool End
    callback.on_tool_end(output="Cloudy, 15C")
    
    assert any("Tool output: Cloudy, 15C" in r for r in trace.reasoning_chain)

def test_langchain_callback_agent_action():
    """Verify that agent actions (decisions) are captured."""
    trace = TraceLog(agent_id="test_agent", prompt_received="Search for AegisTrace")
    callback = AegisLangChainCallback(trace)

    # Simulate Agent Action
    mock_action = MagicMock()
    mock_action.tool = "google_search"
    mock_action.tool_input = "AegisTrace observability"
    
    callback.on_agent_action(action=mock_action)
    
    # on_agent_action should add to actions_taken
    # In interceptors.py: 
    # self.trace.actions_taken.append(ActionLog(action_type="tool_call", target=action.tool, ...))
    
    assert any(a.action_type == "tool_call" and a.target == "google_search" for a in trace.actions_taken)

def test_langchain_callback_errors():
    """Verify that errors are captured."""
    trace = TraceLog(agent_id="test_agent")
    callback = AegisLangChainCallback(trace)

    # Simulate LLM Error
    callback.on_llm_error(error=RuntimeError("Rate limit exceeded"))
    
    assert trace.error == "Rate limit exceeded"
    assert any("LLM ERROR: Rate limit exceeded" in r for r in trace.reasoning_chain)

    # Simulate Chain Error
    callback.on_chain_error(error=ValueError("Invalid input"))
    assert trace.status == "error"
    assert "Invalid input" in trace.error
