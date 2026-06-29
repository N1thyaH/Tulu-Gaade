document.addEventListener('DOMContentLoaded', function() {
  loadTableData();
  setupAudioControls();
});

// Fetch and populate table with data
async function loadTableData() {
  try {
    const response = await fetch('data.json');
    if (!response.ok) throw new Error('Failed to load data');
    
    const data = await response.json();
    const tbody = document.querySelector('tbody');
    tbody.innerHTML = ''; // Clear existing data
    
    data.forEach(item => {
      const row = createTableRow(item);
      tbody.appendChild(row);
    });
    
    console.log('Table data loaded successfully');
  } catch (error) {
    console.error('Error loading table data:', error);
    const tbody = document.querySelector('tbody');
    tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: red; padding: 20px;">Failed to load data</td></tr>';
  }
}

// Create a table row element
function createTableRow(item) {
  const row = document.createElement('tr');
  
  row.innerHTML = `
    <td class="sl-no">${item.sl_no}</td>
    <td class="gaade">${item.gaade}</td>
    <td class="literal">${item.literal_meaning}</td>
    <td class="inner">${item.inner_meaning}</td>
    <td class="voice-cell">
      <button class="speaker-icon" data-audio="${item.voice}" title="Play pronunciation">
        🔊
      </button>
    </td>
  `;
  
  return row;
}

// Setup audio control functionality
function setupAudioControls() {
  document.addEventListener('click', function(event) {
    if (event.target.classList.contains('speaker-icon')) {
      event.preventDefault();
      const audioPath = event.target.getAttribute('data-audio');
      playAudio(audioPath, event.target);
    }
  });
}

// Play audio with visual feedback
function playAudio(audioPath, buttonElement) {
  // Stop any currently playing audio
  stopCurrentAudio();
  
  // Create and play audio
  const audio = new Audio(audioPath);
  
  // Add playing class for animation
  buttonElement.classList.add('playing');
  
  audio.addEventListener('play', function() {
    console.log('Playing: ' + audioPath);
  });
  
  audio.addEventListener('ended', function() {
    buttonElement.classList.remove('playing');
    console.log('Finished playing: ' + audioPath);
  });
  
  audio.addEventListener('error', function() {
    buttonElement.classList.remove('playing');
    console.error('Error playing audio: ' + audioPath);
    alert('Unable to play audio. Make sure the audio file exists at: ' + audioPath);
  });
  
  // Store reference for stopping
  window.currentAudio = audio;
  
  try {
    audio.play().catch(function(error) {
      buttonElement.classList.remove('playing');
      console.error('Playback failed:', error);
    });
  } catch (error) {
    buttonElement.classList.remove('playing');
    console.error('Error initiating playback:', error);
  }
}

// Stop currently playing audio
function stopCurrentAudio() {
  if (window.currentAudio && window.currentAudio instanceof Audio) {
    window.currentAudio.pause();
    window.currentAudio.currentTime = 0;
    
    // Remove playing class from all buttons
    document.querySelectorAll('.speaker-icon').forEach(button => {
      button.classList.remove('playing');
    });
  }
}

// Optional: Keyboard navigation support
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    stopCurrentAudio();
  }
});
