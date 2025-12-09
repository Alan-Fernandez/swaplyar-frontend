import Swal from 'sweetalert2';

export const showSwalAlert = (
  title: string,
  text: string,
  icon: 'success' | 'error' | 'warning' | 'info' | 'question',
  isDark: boolean = false
) => {
  return Swal.fire({
    title,
    text,
    icon,
    background: isDark ? '#323232' : '#fffffb',
    color: isDark ? '#ebe7e0' : '#252526',
    confirmButtonColor: isDark ? '#4f46e5' : '#3b82f6',
    customClass: {
      popup: isDark ? 'swal-dark' : 'swal-light',
      confirmButton: 'swal-confirm-btn'
    }
  });
};

const triggerConfetti = () => {
  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '9999';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d')!;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles: any[] = [];
  const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff'];

  for (let i = 0; i < 100; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -10,
      vx: (Math.random() - 0.5) * 6,
      vy: Math.random() * 3 + 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 8 + 4
    });
  }

  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach((particle, index) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += 0.1;
      
      ctx.fillStyle = particle.color;
      ctx.fillRect(particle.x, particle.y, particle.size, particle.size);
      
      if (particle.y > canvas.height) {
        particles.splice(index, 1);
      }
    });
    
    if (particles.length > 0) {
      requestAnimationFrame(animate);
    } else {
      document.body.removeChild(canvas);
    }
  };
  
  animate();
};

export const showWhatsAppAlert = (
  title: string,
  text: string,
  isDark: boolean = false,
  showConfetti: boolean = false
) => {
  if (showConfetti) {
    triggerConfetti();
  }
  
  return Swal.fire({
    html: `
      <div style="text-align: center;">
        <svg width="60" height="60" viewBox="0 0 24 24" fill="#25D366" style="margin-bottom: 20px;">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.488"/>
        </svg>
        <h2 style="margin: 10px 0; font-size: 24px; font-weight: 600;">${title}</h2>
        <p style="margin: 0; font-size: 16px;">${text}</p>
      </div>
    `,
    showConfirmButton: true,
    background: isDark ? '#323232' : '#fffffb',
    color: isDark ? '#ebe7e0' : '#252526',
    confirmButtonColor: isDark ? '#3b82f6' : '#3b82f6',
    width: 400,
    customClass: {
      popup: isDark ? 'swal-dark swal-whatsapp' : 'swal-light swal-whatsapp',
      confirmButton: 'swal-confirm-btn'
    }
  });
};