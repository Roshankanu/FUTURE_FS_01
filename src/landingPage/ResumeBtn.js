import React from 'react';

function ResumeBtn({ className = 'btn-outline-accent' }) {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Roshan_Kumar_Kanu_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <button type="button" className={className} onClick={handleDownload}>
      <i className="fa-solid fa-download" aria-hidden="true" />
      <span>Download CV</span>
    </button>
  );
}

export default ResumeBtn;