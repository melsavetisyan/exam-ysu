function nextInput(e){
    e.preventDefault();
      const focusable = Array.from(document.querySelectorAll('input, button, select, textarea, [tabindex]:not([tabindex="-1"])'))
        .filter(el => !el.disabled && !el.readOnly);
      const index = focusable.indexOf(e.target);
      if (index > -1 && index + 1 < focusable.length) {
        focusable[index + 1].focus();
      }
  }

export default nextInput