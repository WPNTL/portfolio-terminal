import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import ASCIIArt from './terminal/ASCIIArt';
import TerminalOutput from './terminal/TerminalOutput';
import CommandInput from './terminal/CommandInput';

export default function Terminal() {
  const [lines, setLines] = useState([]);
  const [currentPath, setCurrentPath] = useState('/');
  const [commandHistory, setCommandHistory] = useState([]);
  const [isInitialized, setIsInitialized] = useState(false);
  const [isHackerMode, setIsHackerMode] = useState(false);
  const [audioRef, setAudioRef] = useState(null);
  const [isDoomOpen, setIsDoomOpen] = useState(false);
  const terminalRef = useRef(null);

  const fileSystem = {
    '/': { type: 'directory', children: ['about', 'projects', 'skills', 'softskills', 'languages', 'contact',] },
    '/about': {
      type: 'directory',
      content: `
<span class="text-green-400 font-bold">>_ About Me</span>
-----------------------------------------------------

-Full Stack Developer driven by innovation and a passion for building scalable, user-centered digital experiences.
Strong background in system administration, with solid experience managing Linux and Windows servers, databases, 
and ERP systems — combined with hands-on expertise in modern web development using React.js, Node.js, JavaScript, 
PHP, HTML, CSS, and REST APIs.

-Currently expanding knowledge in Python, system architecture, and process automation to bridge infrastructure and 
development for smarter, more efficient solutions.

-Always seeking new challenges, learning opportunities, and environments where technology makes a real impact.

Porto Alegre — RS — Brazil

-----------------------------------------------------
`
    },
    '/projects': {
      type: 'directory',
      content: `
<span class="text-green-400 font-bold">>_ Projects</span>
-----------------------------------------------------
- Featured projects:

  <span class="text-yellow-400">Vehicle Access Control System /</span> <a href="https://portaria-new.onrender.com/" target="_blank" class="text-blue-400 hover:text-blue-300 underline">Go to the site</a> <span class="text-yellow-400">/</span><a href="https://github.com/WPNTL/PORTARIA-NEW" target="_blank" class="text-blue-400 hover:text-blue-300 underline"> GitHub repository</a>
    This access control system manages vehicles and visitors entering and leaving a company, generates logs of all 
    activities, and has a CRUD system for user managementT
    <span class="text-red-400">Technologies:</span> Python, JavaScript, HTML, CSS, SQLite, hosted on Render.com
     
  <span class="text-yellow-400">My old portfolio website /</span> <a href="https://portfolio-wesley.onrender.com/" target="_blank" class="text-blue-400 hover:text-blue-300 underline">Go to the site</a> <span class="text-yellow-400">/</span><a href="https://github.com/WPNTL/meu_site_90-s_aesthetic" target="_blank" class="text-blue-400 hover:text-blue-300 underline"> GitHub repository</a>
    My old portfolio website, built with a 90's aesthetic, featuring a retro design and nostalgic elements, base totally in 
    React95, credits on site.
    <span class="text-red-400">Technologies:</span> React.js, React95, JavaScript, HTML, CSS, hosted on Render.com

  <span class="text-yellow-400">Discord Bot /</span> <span class="text-yellow-400"></span><a href="https://github.com/WPNTL/discord-bot-SESMT-" target="_blank" class="text-blue-400 hover:text-blue-300 underline">GitHub Repository</a>
    Bot that controls message sending, generates logs, and responds automatically.
    <span class="text-red-400">Technologies:</span> Python, Discord.py, hosted on a Ubuntu Server (VPS)
-----------------------------------------------------
`
    },
    '/skills': {
      type: 'directory',
      content: `
<span class="text-green-400 font-bold">>_ Technical Skills</span>
-----------------------------------------------------
<span class="text-cyan-400">Frontend</span>
  ▸ React, Next.js, Vue.js
  ▸ JavaScript, TypeScript
  ▸ HTML5, CSS3, TailwindCSS
  ▸ Responsive Design, UI/UX
<span class="text-cyan-400">Backend</span>
  ▸ Node.js, Express
  ▸ Python, FastAPI
  ▸ RESTful APIs, GraphQL
  ▸ Databases: SQLite, PostgreSQL, MySQL
<span class="text-cyan-400">DevOps & Tools</span>
  ▸ Git, GitHub, GitLab
  ▸ Docker, CI/CD
  ▸ Linux, Bash Scripting
  ▸ AWS, Vercel, Netlify
-----------------------------------------------------`},
    '/softskills': {
      type: 'directory',
      content: `
<span class="text-green-400 font-bold">>_ SoftSkills</span>
-----------------------------------------------------

<span class="text-cyan-400">Self-Motivated:</span>    ▓▓▓▓▓▓▒▒▒  <span class="text-gray-400">80%</span><br>
<span class="text-cyan-400">Team-Work:</span>         ▓▓▓▓▓▓▓▒▒  <span class="text-gray-400">90%</span><br>
<span class="text-cyan-400">Communication:</span>     ▓▓▓▓▓▒▒▒▒  <span class="text-gray-400">70%</span><br>
<span class="text-cyan-400">Resilience:</span>        ▓▓▓▓▓▒▒▒▒  <span class="text-gray-400">70%</span><br>
<span class="text-cyan-400">Leadership:</span>        ▓▓▓▓▓▓▓▒▒  <span class="text-gray-400">90%</span>

-----------------------------------------------------
`
    },
    '/languages': {
      type: 'directory',
      content: `
<span class="text-green-400 font-bold">>_ Languages</span>
-----------------------------------------------------

<span class="text-cyan-400">Portuguese:</span>         ▓▓▓▓▓▓▓▓▓  <span class="text-gray-400">100%</span><br>
<span class="text-cyan-400">English:</span>            ▓▓▓▓▓▓▓▒▒  <span class="text-gray-400">80%</span><br>
<span class="text-cyan-400">Spanish:</span>            ▓▓▓▓▓▓▓▒▒  <span class="text-gray-400">90%</span>

-----------------------------------------------------
`
    },
    '/contact': {
      type: 'directory',
      content: `
<span class="text-green-400 font-bold">> Contact</span>
-----------------------------------------------------

- <span class="text-gray-400">Email:</span> 
   <a href="mailto:wesleypuntel@gmail.com" class="text-gray-400 hover:text-blue-400 underline cursor-pointer">wesleypuntel@gmail.com</a>

- <span class="text-gray-400">LinkedIn:</span>
   <a href="https://www.linkedin.com/in/wesleypuntel/" target="_blank" class="text-gray-400 hover:text-blue-400 underline">www.linkedin.com/WesleyPuntel</a>

- <span class="text-gray-400">GitHub:</span>
   <a href="https://github.com/WPNTL" target="_blank" class="text-gray-400 hover:text-blue-400 underline">github.com/WPNTL</a>

- <span class="text-gray-400">Website:</span>
   <a href="https://terminal-portfolio-sand-omega.vercel.app/" target="_blank" class="text-gray-400 hover:text-blue-400 underline">wesley.sh</a>

-----------------------------------------------------

<span class="text-yellow-400">- I am always open to new opportunities and collaborations!</span>
`
    }
  };

  useEffect(() => {
    setTimeout(() => {
      const welcomeLines = [
        { type: 'output', text: '' },
        { type: 'output', text: '<div class="flex justify-center mb-4"><div>' }
      ];
      setLines(welcomeLines);
      setTimeout(() => {
        showWelcomeMessage();
        setIsInitialized(true);
      }, 100);
    }, 500);
  }, []);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [lines]);

  useEffect(() => {
    const handleCtrlC = (e) => {
      if (e.ctrlKey && e.key === 'c') {
        e.preventDefault();
        if (isHackerMode) {
          addLine({ type: 'command', text: '^C', path: currentPath });
          addLine({ type: 'output', text: '<span class="text-red-400">Exiting HackerMode...</span>' });
          setIsHackerMode(false);
          if (audioRef) {
            audioRef.pause();
            try { audioRef.currentTime = 0; } catch (err) {}
            setAudioRef(null);
          }
        } else {
          addLine({ type: 'command', text: '^C', path: currentPath });
        }
      }
    };
    window.addEventListener('keydown', handleCtrlC);
    return () => window.removeEventListener('keydown', handleCtrlC);
  }, [isHackerMode, audioRef, currentPath]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isDoomOpen) {
        closeDoom();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isDoomOpen]);

  const addLine = (line) => setLines(prev => [...prev, line]);

  const showWelcomeMessage = () => {
    addLine({
      type: 'output',
      text: `
<span class="text-gray-400">~/.Wesley.sh terminal</span> <span class="text-green-400">v1.0.0</span>
<!-- <span class="text-cyan-400">Welcome to my interactive portfolio!</span> -->
Type <span class="text-yellow-400">'help'</span> to see available commands.
Type <span class="text-yellow-400">'hackermode'</span> to unlock super powers (sound on)
Type <span class="text-yellow-400">'exit'</span> or <span class="text-yellow-400">'CTRL + C'</span> to back to reality (exit HackerMode)
Type <span class="text-yellow-400">'doom'</span> to well... play DOOM ! (press ESC to exit)
`
    });
  };

  const openDoom = () => {
    setIsDoomOpen(true);
    addLine({ type: 'output', text: '<span class="text-green-400">Entering DOOM gates...</span>' });
  };

  const closeDoom = () => {
    setIsDoomOpen(false);
    addLine({ type: 'output', text: '<span class="text-red-400">Exited DOOM.</span>' });
  };

  const executeCommand = (cmd) => {
    const trimmedCmd = cmd.trim();
    setCommandHistory(prev => [...prev, trimmedCmd]);
    addLine({ type: 'command', text: trimmedCmd, path: currentPath });

    const parts = trimmedCmd.split(' ');
    const command = parts[0].toLowerCase();
    const args = parts.slice(1);

    switch (command) {
      case 'help':
        addLine({
          type: 'output',
          text: `
<span class="text-green-400 font-bold">>_ Command List:</span>

  <span class="text-yellow-400">clear</span>           Clear the terminal.
  <span class="text-yellow-400">bash</span>            Restart the terminal.
  <span class="text-yellow-400">help</span>            Display this message.
  <span class="text-yellow-400">about</span>           Information about me.
  <span class="text-yellow-400">projects</span>        My projects.
  <span class="text-yellow-400">skills</span>          My Skills.
  <span class="text-yellow-400">softskills</span>      My SoftSkills.
  <span class="text-yellow-400">languages</span>       spoken languages
  <span class="text-yellow-400">contact</span>         Contact me.
  <span class="text-yellow-400">hackermode</span>      Enable hacker mode.
  <span class="text-yellow-400">exit</span>            Leave hacker mode.
  <span class="text-yellow-400">github</span>          Open my GitHub.
  <span class="text-yellow-400">doom</span>            Launch DOOM emulator in-page.
`
        });
        break;

      case 'hackermode':
  if (isHackerMode) {
    addLine({ type: 'output', text: '<span class="text-red-400">You are already in no HackerMode!</span>' });
    break;
  }

  addLine({ type: 'output', text: '<span class="text-green-400">Initializing HackerMode sequence...</span>' });

  let fakeLines = [
    'Loading neural interfaces...',
    'Decrypting access protocols...',
    'Calling Mr.Robot cell phone...',
    'Injecting root privileges...',
    'Activating stealth modules...',
    'Installing WinRar...',
    'Bypassing firewalls...',
    'Spawning AI subroutines...',
    'Emulating Pokémon FireRed...',
    'Syncing GPU pipelines...',
    'Calibrating sensors...',
    'Starting the DeLorean engine...',
    'Encrypting communication channels...',
    'Access granted. Welcome, Operator.'
  ];

  fakeLines.forEach((line, i) => {
    setTimeout(() => {
      addLine({ type: 'output', text: `<span class="text-green-400">${line}</span>` });
    }, i * 100);
  });

  setTimeout(() => {
    addLine({
      type: 'output',
      text: `<span class="text-green-400">Progress:</span> <span class="text-white">[ 0% ] [..................................................]</span>`
    });

    let progress = 0;
    const updateInterval = 100;
    const totalDuration = 1000;
    const steps = totalDuration / updateInterval;
    const increment = 100 / steps;

    const interval = setInterval(() => {
      progress += increment;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setLines(prev => {
          const newLines = [...prev];
          const bars = '#'.repeat(50);
          newLines[newLines.length - 1] = {
            type: 'output',
            text: `<span class="text-green-400">Progress:</span> <span class="text-white">[ 100% ] [${bars}]</span>`
          };
          return newLines;
        });

          setTimeout(() => {
          setLines([]);
          showWelcomeMessage();
          setIsHackerMode(true);
          addLine({ type: 'output', text: '<span class="text-green-400">Entering HackerMode...</span>' });
          const audio = new Audio('/media/hackermusic.mp3');
          audio.loop = true;
          audio.volume = 0.1;
          audio.play().catch(() => {});
          setAudioRef(audio);
        }, 500);
      } else {
        const bars = '#'.repeat(Math.floor(progress / 2));
        const dots = '.'.repeat(50 - Math.floor(progress / 2));
        setLines(prev => {
          const newLines = [...prev];
          newLines[newLines.length - 1] = {
            type: 'output',
            text: `<span class="text-green-400">Progress:</span> <span class="text-white">[ ${progress.toFixed(0)}% ] [${bars}${dots}]</span>`
          };
          return newLines;
        });
      }
    }, updateInterval);
  }, fakeLines.length * 100);
  break;

      case 'exit':
        if (isHackerMode) {
          setIsHackerMode(false);
          addLine({ type: 'output', text: '<span class="text-red-400">Exiting HackerMode...</span>' });
          if (audioRef) {
            audioRef.pause();
            try { audioRef.currentTime = 0; } catch (e) {}
            setAudioRef(null);
          }
        } else {
          addLine({ type: 'output', text: '<span class="text-red-400">You are not in  HackerMode!</span>' });
        }
        break;

      case 'clear':
      case 'bash':
        setLines([]);
        showWelcomeMessage();
        break;

      case 'ls': {
        const targetPath = args[0]
          ? (currentPath === '/' ? `/${args[0]}` : `${currentPath}/${args[0]}`)
          : currentPath;
        const target = fileSystem[targetPath];
        if (target && target.children) {
          const items = target.children.map(item => `<span class="text-gray-200">∟ ${item}</span>`).join('\n  ');
          addLine({ type: 'output', text: `  ${items}` });
        } else if (target && !target.children) {
          addLine({ type: 'output', text: `  ${targetPath === '/' ? '/' : targetPath.replace(/^\//, '')}` });
        } else {
          addLine({ type: 'error', text: `ls: cannot access '${args[0] || targetPath}': No such file or directory` });
        }
        break;
      }

      case 'cd':
        if (args[0] === '..') {
          if (currentPath !== '/') {
            setCurrentPath('/');
            addLine({ type: 'output', text: '<span class="text-green-400">Returned to the root directory</span>' });
          }
        } else if (args[0]) {
          const newPath = currentPath === '/' ? `/${args[0]}` : `${currentPath}/${args[0]}`;
          if (fileSystem[newPath]) {
            setCurrentPath(newPath);
            if (fileSystem[newPath].content) {
              addLine({ type: 'output', text: fileSystem[newPath].content });
            }
          } else {
            addLine({ type: 'error', text: `cd: ${args[0]}: Directory not found` });
          }
        } else {
          setCurrentPath('/');
        }
        break;

      case 'cat':
        if (args[0]) {
          const targetPath = currentPath === '/' ? `/${args[0]}` : `${currentPath}/${args[0]}`;
          if (fileSystem[targetPath] && fileSystem[targetPath].content) {
            addLine({ type: 'output', text: fileSystem[targetPath].content });
          } else {
            addLine({ type: 'error', text: `cat: ${args[0]}: File or directory not found` });
          }
        } else {
          addLine({ type: 'error', text: 'cat: missing file name' });
        }
        break;

      case 'projects':
        if (fileSystem['/projects'].content) addLine({ type: 'output', text: fileSystem['/projects'].content });
        break;

      case 'skills':
        if (fileSystem['/skills'].content) addLine({ type: 'output', text: fileSystem['/skills'].content });
        break;

      case 'softskills':
        if (fileSystem['/softskills'].content) addLine({ type: 'output', text: fileSystem['/softskills'].content });
        break;

      case 'languages':
        if (fileSystem['/languages'].content) addLine({ type: 'output', text: fileSystem['/languages'].content });
        break;

      case 'about':
        if (fileSystem['/about'].content) addLine({ type: 'output', text: fileSystem['/about'].content });
        break;

      case 'contact':
        if (fileSystem['/contact'].content) addLine({ type: 'output', text: fileSystem['/contact'].content });
        break;

      case 'github':
        addLine({ type: 'output', text: `<span class="text-white">Unpacking GitHub repository ...</span>` });
        let progress = 0;
        const updateInterval = 100;
        const totalDuration = 4000;
        const steps = totalDuration / updateInterval;
        const increment = 100 / steps;
        setLines(prev => [
          ...prev,
          {
            type: 'output',
            text: `<span class="text-green-400">Progress:</span> <span class="text-white">[ 0% ] [..................................................]</span>`
          }
        ]);
        const interval = setInterval(() => {
          progress += increment;
          if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setLines(prev => {
              const newLines = [...prev];
              const bars = '#'.repeat(50);
              newLines[newLines.length - 1] = {
                type: 'output',
                text: `<span class="text-green-400">Progress:</span> <span class="text-white">[ 100% ] [${bars}]</span>`
              };
              return newLines;
            });
            setTimeout(() => window.open('https://github.com/WPNTL', '_blank'), 500);
          } else {
            const bars = '#'.repeat(Math.floor(progress / 2));
            const dots = '.'.repeat(50 - Math.floor(progress / 2));
            setLines(prev => {
              const newLines = [...prev];
              newLines[newLines.length - 1] = {
                type: 'output',
                text: `<span class="text-green-400">Progress:</span> <span class="text-white">[ ${progress.toFixed(0)}% ] [${bars}${dots}]</span>`
              };
              return newLines;
            });
          }
        }, updateInterval);
        break;

      case 'doom':
        if (isDoomOpen) {
          addLine({ type: 'output', text: '<span class="text-red-400">DOOM is already running. Press ESC to close.</span>' });
        } else {
          openDoom();
        }
        break;

      default:
        addLine({
          type: 'error',
          text: `Command not found: ${command}. Type 'help' to see the available commands`
        });
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {isHackerMode && (
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/media/hackermode_poster.jpg"
        >
          <source src="/media/hackermode_optimized.webm" type="video/webm" />
          <source src="/media/hackermode_optimized.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      )}

      {isDoomOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95">
          <div className="absolute top-4 right-4 z-60">
            <button onClick={closeDoom} className="px-3 py-1 bg-red-600 rounded-md text-white">Close</button>
          </div>
          <iframe title="DOOM Emulator" src="https://danihre.github.io/jsdoom/" className="w-[90vw] h-[80vh] md:w-[1200px] md:h-[720px] border-0 shadow-2xl" />
        </div>
      )}

      <div className={`relative z-10 min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-green-400 p-4 md:p-8 transition-all duration-500 ${isHackerMode ? 'opacity-80' : 'opacity-100'}`}>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="max-w-5xl mx-auto">
          <div className="bg-black/40 backdrop-blur-xl rounded-2xl shadow-2xl border border-green-500/20 overflow-hidden">
            <div className="bg-gray-800/50 px-4 py-3 flex items-center gap-2 border-b border-green-500/20">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500 shadow-lg shadow-red-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-lg shadow-yellow-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-green-500 shadow-lg shadow-green-500/50"></div>
              </div>
              <div className="flex-1 text-center">
                <span className="text-gray-400 text-sm font-mono">wesley@terminal:~</span>
              </div>
            </div>

            <div ref={terminalRef} className="p-6 h-[70vh] md:h-[75vh] overflow-y-auto custom-scrollbar" onClick={() => document.querySelector('input')?.focus()}>
              <div className="flex justify-center mb-8">
                <ASCIIArt />
              </div>
              <TerminalOutput lines={lines} />
              {isInitialized && (
                <CommandInput currentPath={currentPath} onCommand={executeCommand} commandHistory={commandHistory} />
              )}
            </div>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.5 }} className="mt-6 text-center">
            <p className="text-gray-500 text-sm font-mono">
              Developed by <span className="text-green-400">Wesley(WPNTL)</span> • 2025 •{' '}
              <a href="https://github.com/WPNTL" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors underline">
                GitHub
              </a>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
