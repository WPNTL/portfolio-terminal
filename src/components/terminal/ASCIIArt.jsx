import React from 'react';

export default function ASCIIArt() {
  const wesleyArt = `
          ██╗    ██╗███████╗███████╗██╗     ███████╗██╗   ██╗          
          ██║    ██║██╔════╝██╔════╝██║     ██╔════╝╚██╗ ██╔╝          
█████╗    ██║ █╗ ██║█████╗  ███████╗██║     █████╗   ╚████╔╝     █████╗
╚════╝    ██║███╗██║██╔══╝  ╚════██║██║     ██╔══╝    ╚██╔╝      ╚════╝
          ╚███╔███╔╝███████╗███████║███████╗███████╗   ██║             
           ╚══╝╚══╝ ╚══════╝╚══════╝╚══════╝╚══════╝   ╚═╝             
  `;
const subtitle = "               //Welcome to my interactive portfolio//";

  return (
    <div className="font-mono text-xs sm:text-sm md:text-base leading-tight select-none">
     <pre className="text-green-400">{wesleyArt}</pre>
     <pre className="text-red-400">{subtitle}</pre>
    </div>
  );
}
