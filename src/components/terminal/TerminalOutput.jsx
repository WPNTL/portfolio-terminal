import React from 'react';
import { motion } from 'framer-motion';

export default function TerminalOutput({ lines }) {
  return (
    <div className="space-y-1 mb-4">
      {lines.map((line, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="font-mono text-sm"
        >
          {line.type === 'command' && (
            <div className="flex items-start gap-2">
              <span className="text-green-500"> </span>
              <span className="text-blue-400"> root@wesleydev:~#{line.path}</span>
              <span className="text-white">{line.text}</span>
            </div>
          )}
          {line.type === 'output' && (
            <div 
              className="text-gray-300 ml-4 whitespace-pre-wrap"
              dangerouslySetInnerHTML={{ __html: line.text }}
            />
          )}
          {line.type === 'error' && (
            <div className="text-red-400 ml-4">{line.text}</div>
          )}
          {line.type === 'success' && (
            <div className="text-green-400 ml-4">{line.text}</div>
          )}
        </motion.div>
      ))}
    </div>
  );
}

