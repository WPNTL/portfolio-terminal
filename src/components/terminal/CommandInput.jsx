import React, { useState, useEffect, useRef } from 'react';

export default function CommandInput({ currentPath, onCommand, commandHistory }) {
  const [input, setInput] = useState('');
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [suggestions, setSuggestions] = useState([]);
  const inputRef = useRef(null);

  const availableCommands = [
    'help', 'ls', 'cd', 'cat', 'clear',
    'about', 'projects', 'skills',
    'softskills', 'contact', 'github', 'bash', 'hackermode', 'exit', 'languages', 'doom'
  ];

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (input.trim() === '') {
      setSuggestions([]);
      return;
    }
    const matches = availableCommands.filter(cmd =>
      cmd.toLowerCase().startsWith(input.toLowerCase())
    );
    setSuggestions(matches);
  }, [input]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onCommand(input.trim());
      setInput('');
      setHistoryIndex(-1);
      setSuggestions([]);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex + 1;
        if (newIndex < commandHistory.length) {
          setHistoryIndex(newIndex);
          setInput(commandHistory[commandHistory.length - 1 - newIndex]);
        }
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      if (suggestions.length === 1) {
        setInput(suggestions[0]);
      }
    }
  };

  return (
    <div className="font-mono text-sm">
      <form onSubmit={handleSubmit} className="flex items-start gap-2">
        <span className="text-green-500 select-none"> </span>
        <span className="text-blue-400 select-none"> root@wesleydev:~#{currentPath}</span>
        <div className="flex-1 relative">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="bg-transparent text-white outline-none w-full caret-green-400"
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
          />
          {suggestions.length > 0 && suggestions[0].toLowerCase() !== input.toLowerCase() && (
            <span className="absolute left-0 top-0 text-gray-500 pointer-events-none select-none">
              {suggestions[0]}
            </span>
          )}
        </div>
      </form>

      {suggestions.length > 1 && (
        <div className="ml-8 mt-1 flex flex-wrap gap-x-6 gap-y-1 text-yellow-400">
          {suggestions.map((cmd, idx) => (
            <span key={idx}>{cmd}</span>
          ))}
        </div>
      )}
    </div>
  );
}
