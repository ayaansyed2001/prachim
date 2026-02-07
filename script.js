let currentSlide = 1;
const totalSlides = 4;

function goToSlide1() {
  const currentSlide = document.querySelector('.slide.active');
  const slide1 = document.getElementById('slide1');
  
  if (currentSlide) {
    currentSlide.classList.remove('active');
    currentSlide.classList.add('prev');
  }
  
  setTimeout(() => {
    slide1.classList.add('active');
    slide1.classList.remove('prev');
    slide1.style.zIndex = '10';
  }, 300);
}

function goToSlide2() {
  const currentSlide = document.querySelector('.slide.active');
  const slide2 = document.getElementById('slide2');
  
  if (currentSlide) {
    currentSlide.classList.remove('active');
    currentSlide.classList.add('prev');
  }
  
  setTimeout(() => {
    slide2.classList.add('active');
    slide2.classList.remove('prev');
    slide2.style.zIndex = '10';
    
    const noButton = document.getElementById('noButton');
    noButton.style.transform = 'translate(0, 0)';
    
    const sorryText = document.querySelector('.sorry-text');
    sorryText.style.animation = 'bounceIn 1s ease-out';
    
    const buttons = document.querySelectorAll('.button-container button');
    buttons.forEach((btn, index) => {
      setTimeout(() => {
        btn.style.opacity = '0';
        btn.style.transform = 'translateY(30px)';
        btn.style.transition = 'all 0.6s ease-out';
        setTimeout(() => {
          btn.style.opacity = '1';
          btn.style.transform = 'translateY(0)';
        }, 50);
      }, index * 200);
    });
  }, 300);
}

let mouseMoveHandler = null;

function repelButton() {
  const noButton = document.getElementById('noButton');
  
  if (mouseMoveHandler) {
    document.removeEventListener('mousemove', mouseMoveHandler);
  }
  
  mouseMoveHandler = function(e) {
    const rect = noButton.getBoundingClientRect();
    const buttonCenterX = rect.left + rect.width / 2;
    const buttonCenterY = rect.top + rect.height / 2;
    
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    
    const distance = Math.sqrt(
      Math.pow(mouseX - buttonCenterX, 2) + Math.pow(mouseY - buttonCenterY, 2)
    );
    
    const detectionRadius = 400;
    const maxRepelDistance = 300;
    
    if (distance < detectionRadius) {
      const angle = Math.atan2(mouseY - buttonCenterY, mouseX - buttonCenterX);
      const repelStrength = (detectionRadius - distance) / detectionRadius;
      const moveX = Math.cos(angle + Math.PI) * maxRepelDistance * repelStrength;
      const moveY = Math.sin(angle + Math.PI) * maxRepelDistance * repelStrength;
      
      noButton.style.transform = `translate(${moveX}px, ${moveY}px)`;
      noButton.style.transition = 'transform 0.05s ease-out';
    } else {
      noButton.style.transform = 'translate(0, 0)';
      noButton.style.transition = 'transform 0.3s ease-out';
    }
  };
  
  document.addEventListener('mousemove', mouseMoveHandler);
  
  noButton.addEventListener('mouseleave', function resetButton() {
    noButton.style.transform = 'translate(0, 0)';
    noButton.style.transition = 'transform 0.5s ease-out';
    if (mouseMoveHandler) {
      document.removeEventListener('mousemove', mouseMoveHandler);
      mouseMoveHandler = null;
    }
    noButton.removeEventListener('mouseleave', resetButton);
  });
}

function showYesSlide() {
  const slide2 = document.getElementById('slide2');
  const slide3 = document.getElementById('slide3-yes');
  
  slide2.classList.remove('active');
  slide2.classList.add('prev');
  
  const noButton = document.getElementById('noButton');
  noButton.style.transform = 'translate(0, 0)';
  if (mouseMoveHandler) {
    document.removeEventListener('mousemove', mouseMoveHandler);
    mouseMoveHandler = null;
  }
  
  setTimeout(() => {
    slide3.classList.add('active');
    slide3.style.zIndex = '10';
    
    const photo = document.getElementById('couple-photo');
    photo.src = 'new/img11.jpeg';
    photo.style.display = 'block';
    photo.style.animation = 'photoZoom 1s ease-out';
    
    const comment = document.getElementById('photo-comment-text');
    const paragraph = document.getElementById('paragraph-text');
    
    setTimeout(() => {
      comment.style.opacity = '0';
      comment.style.transform = 'translateY(20px)';
      comment.style.transition = 'all 0.6s ease-out';
      setTimeout(() => {
        comment.style.opacity = '1';
        comment.style.transform = 'translateY(0)';
      }, 50);
    }, 500);
    
    setTimeout(() => {
      paragraph.style.opacity = '0';
      paragraph.style.transform = 'translateY(20px)';
      paragraph.style.transition = 'all 0.6s ease-out';
      setTimeout(() => {
        paragraph.style.opacity = '1';
        paragraph.style.transform = 'translateY(0)';
      }, 50);
    }, 800);
  }, 300);
}

function showProposal() {
  const slide2 = document.getElementById('slide2');
  const slide4 = document.getElementById('slide4-proposal');
  
  slide2.classList.remove('active');
  slide2.classList.add('prev');
  
  const noButton = document.getElementById('noButton');
  noButton.style.transform = 'translate(0, 0)';
  if (mouseMoveHandler) {
    document.removeEventListener('mousemove', mouseMoveHandler);
    mouseMoveHandler = null;
  }
  
  setTimeout(() => {
    slide4.classList.add('active');
    slide4.style.zIndex = '10';
    
    const proposalPhoto = document.getElementById('proposal-photo');
    proposalPhoto.src = 'new/solo.jpeg';
    proposalPhoto.style.display = 'block';
    proposalPhoto.style.animation = 'photoZoom 1s ease-out';
    
    const proposalTitle = slide4.querySelector('h2');
    proposalTitle.style.animation = 'bounceIn 1s ease-out';
    
    const proposalLetter = slide4.querySelector('.proposal-letter');
    setTimeout(() => {
      proposalLetter.style.opacity = '0';
      proposalLetter.style.transform = 'translateY(30px)';
      proposalLetter.style.transition = 'all 0.8s ease-out';
      setTimeout(() => {
        proposalLetter.style.opacity = '1';
        proposalLetter.style.transform = 'translateY(0)';
      }, 50);
    }, 300);
    
    const paragraphs = proposalLetter.querySelectorAll('p');
    paragraphs.forEach((p, index) => {
      setTimeout(() => {
        p.style.opacity = '0';
        p.style.transform = 'translateX(-20px)';
        p.style.transition = 'all 0.6s ease-out';
        setTimeout(() => {
          p.style.opacity = '1';
          p.style.transform = 'translateX(0)';
        }, 50);
      }, 600 + index * 200);
    });
  }, 300);
}

function showVideo() {
  const slide2 = document.getElementById('slide2');
  const slide5 = document.getElementById('slide5-video');
  
  slide2.classList.remove('active');
  slide2.classList.add('prev');
  
  const noButton = document.getElementById('noButton');
  noButton.style.transform = 'translate(0, 0)';
  if (mouseMoveHandler) {
    document.removeEventListener('mousemove', mouseMoveHandler);
    mouseMoveHandler = null;
  }
  
  setTimeout(() => {
    slide5.classList.add('active');
    slide5.style.zIndex = '10';
    
    const video = document.getElementById('beautiful-video');
    const videoTitle = slide5.querySelector('h2');
    videoTitle.style.animation = 'bounceIn 1s ease-out';
    
    setTimeout(() => {
      video.style.opacity = '0';
      video.style.transform = 'scale(0.8)';
      video.style.transition = 'all 0.8s ease-out';
      setTimeout(() => {
        video.style.opacity = '1';
        video.style.transform = 'scale(1)';
        video.play();
      }, 50);
    }, 300);
  }, 300);
}

function toggleAudio() {
  const backgroundMusic = document.getElementById('backgroundMusic');
  const audioControls = document.getElementById('audio-controls');

  if (backgroundMusic.paused) {
    backgroundMusic.play();
    audioControls.innerHTML = '🎵 Music Playing';
    audioControls.style.background = 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)';
  } else {
    backgroundMusic.pause();
    audioControls.innerHTML = '🔇 Music';
    audioControls.style.background = 'linear-gradient(135deg, #e91e63 0%, #c2185b 100%)';
  }
}

document.addEventListener('DOMContentLoaded', function() {
  const slide1 = document.getElementById('slide1');
  const title = slide1.querySelector('h1');
  const text = slide1.querySelector('p');
  const button = slide1.querySelector('button');
  
  title.style.opacity = '0';
  title.style.transform = 'translateY(-30px)';
  title.style.transition = 'all 1s ease-out';
  
  setTimeout(() => {
    title.style.opacity = '1';
    title.style.transform = 'translateY(0)';
  }, 200);
  
  setTimeout(() => {
    text.style.opacity = '0';
    text.style.transform = 'translateY(20px)';
    text.style.transition = 'all 1s ease-out';
    setTimeout(() => {
      text.style.opacity = '1';
      text.style.transform = 'translateY(0)';
    }, 50);
  }, 400);
  
  setTimeout(() => {
    button.style.opacity = '0';
    button.style.transform = 'scale(0.8)';
    button.style.transition = 'all 0.8s ease-out';
    setTimeout(() => {
      button.style.opacity = '1';
      button.style.transform = 'scale(1)';
    }, 50);
  }, 800);
});
