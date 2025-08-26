const midiFile = require('midi-file');

const banks = [
  "General MIDI",
  "MAGFest",
  "MMX",
];

const programs = [[
    // Piano:
    "Acoustic Grand Piano",
    "Bright Acoustic Piano",
    "Electric Grand Piano",
    "Honky-tonk Piano",
    "Electric Piano 1",
    "Electric Piano 2",
    "Harpsichord",
    "Clavinet",

    // Chromatic Percussion:
    "Celesta",
    "Glockenspiel",
    "Music Box",
    "Vibraphone",
    "Marimba",
    "Xylophone",
    "Tubular Bells",
    "Dulcimer",

    // Organ:
    "Drawbar Organ",
    "Percussive Organ",
    "Rock Organ",
    "Church Organ",
    "Reed Organ",
    "Accordion",
    "Harmonica",
    "Tango Accordion",

    // Guitar:
    "Acoustic Guitar (nylon)",
    "Acoustic Guitar (steel)",
    "Electric Guitar (jazz)",
    "Electric Guitar (clean)",
    "Electric Guitar (muted)",
    "Overdriven Guitar",
    "Distortion Guitar",
    "Guitar harmonics",

    // Bass:
    "Acoustic Bass",
    "Electric Bass (finger)",
    "Electric Bass (pick)",
    "Fretless Bass",
    "Slap Bass 1",
    "Slap Bass 2",
    "Synth Bass 1",
    "Synth Bass 2",

    // Strings:
    "Violin",
    "Viola",
    "Cello",
    "Contrabass",
    "Tremolo Strings",
    "Pizzicato Strings",
    "Orchestral Harp",
    "Timpani",

    // Strings (continued):
    "String Ensemble 1",
    "String Ensemble 2",
    "Synth Strings 1",
    "Synth Strings 2",
    "Choir Aahs",
    "Voice Oohs",
    "Synth Voice",
    "Orchestra Hit",

    // Brass:
    "Trumpet",
    "Trombone",
    "Tuba",
    "Muted Trumpet",
    "French Horn",
    "Brass Section",
    "Synth Brass 1",
    "Synth Brass 2",

    // Reed:
    "Soprano Sax",
    "Alto Sax",
    "Tenor Sax",
    "Baritone Sax",
    "Oboe",
    "English Horn",
    "Bassoon",
    "Clarinet",

    // Pipe:
    "Piccolo",
    "Flute",
    "Recorder",
    "Pan Flute",
    "Blown Bottle",
    "Shakuhachi",
    "Whistle",
    "Ocarina",

    // Synth Lead:
    "Lead 1 (square)",
    "Lead 2 (sawtooth)",
    "Lead 3 (calliope)",
    "Lead 4 (chiff)",
    "Lead 5 (charang)",
    "Lead 6 (voice)",
    "Lead 7 (fifths)",
    "Lead 8 (bass + lead)",

    // Synth Pad:
    "Pad 1 (new age)",
    "Pad 2 (warm)",
    "Pad 3 (polysynth)",
    "Pad 4 (choir)",
    "Pad 5 (bowed)",
    "Pad 6 (metallic)",
    "Pad 7 (halo)",
    "Pad 8 (sweep)",

    // Synth Effects:
    "FX 1 (rain)",
    "FX 2 (soundtrack)",
    "FX 3 (crystal)",
    "FX 4 (atmosphere)",
    "FX 5 (brightness)",
    "FX 6 (goblins)",
    "FX 7 (echoes)",
    "FX 8 (sci-fi)",

    // Ethnic:
    "Sitar",
    "Banjo",
    "Shamisen",
    "Koto",
    "Kalimba",
    "Bag pipe",
    "Fiddle",
    "Shanai",

    // Percussive:
    "Tinkle Bell",
    "Agogo",
    "Steel Drums",
    "Woodblock",
    "Taiko Drum",
    "Melodic Tom",
    "Synth Drum",

    // Sound effects:
    "Reverse Cymbal",
    "Guitar Fret Noise",
    "Breath Noise",
    "Seashore",
    "Bird Tweet",
    "Telephone Ring",
    "Helicopter",
    "Applause",
    "Gunshot",
],
[
    "Square Wave",
    "Sine Wave",
    "Triangle Wave",
    "Sawtooth Wave",
    "MAGFest Wave",
    "MAGStock Wave",
    "Noise",
    "Square Wave Hit",
    "Noise Hit",
],
[
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    "Vibraphone", // 011
    null,
    null,
    null,
    null,
    null,
    "Organ", // 017
    null,
    null,
    null,
    null,
    null,
    null,
    "Acoustic Guitar", // 024
    null,
    null,
    null,
    null,
    "Overdrive Guitar", // 029
    "Distorted Guitar", // 030
    null,
    null,
    null,
    null,
    null,
    "Slap Bass", // 036
    null,
    "Synth Bass", // 038
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    "Strings", // 048
    null,
    null,
    null,
    null,
    null,
    null,
    "Orchestra Hit", // 055
    null,
    null,
    null,
    null,
    null,
    null,
    "Synth Brass", // 062
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null, // 070
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    "Square Wave", // 080
    "Saw Wave", // 081
    "Synth Lead", // 082
    "Synth Lead 2", // 083
    null,
    null,
    null,
    null,
    null,
    null,
    null, // 090
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null, // 100
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null, // 110
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    "Reverse Cymbal",
],
];

function init() {
  // Set up the drag-and-drop
  // Just have the entire window be the drop target
  const dropZone = window;
  const uploadInput = document.getElementById("upload-input");

  dropZone.addEventListener("drop", dropHandler);
  dropZone.addEventListener("dragover", dragOverHandler);

  uploadInput.addEventListener("change", uploadHandler, false);
}

function dropHandler(ev) {
  console.log("File(s) dropped");

  // Prevent default behavior (Prevent file from being opened)
  ev.preventDefault();

  if (ev.dataTransfer.items) {
    // Use DataTransferItemList interface to access the file(s)
    [...ev.dataTransfer.items].forEach((item, i) => {
      // If dropped items aren't files, reject them
      if (item.kind === "file") {
        handleMidiFile(item.getAsFile());
      }
    });
  } else {
    // Use DataTransfer interface to access the file(s)
    [...ev.dataTransfer.files].forEach((file, i) => {
      handleMidiFile(file);
    });
  }
}

function dragOverHandler(ev) {
  ev.preventDefault();
}

function uploadHandler() {
  const fileList = this.files;
  console.log(`upload contains ${fileList.length} files`);
  [...fileList].forEach((item, i) => {
    handleMidiFile(item);
  });
}

function handleMidiFile(file) {
  console.log(`We are expected to handle MIDI file ${file.name} now!`);

  const filesContainer = document.getElementById("files-container");

  getTracks(file).then(function(tracks) {
    createFileNode(file, filesContainer, tracks);
  });
}

function setupProgramSelect(bankNum, progNum, selectElement) {
  // Clear old values
  while (selectElement.firstChild) {
    selectElement.removeChild(selectElement.lastChild);
  }

  // Add the new values
  let progs = bankNum ? programs[bankNum] : programs[0];
  for (let i = 0; i < 128; i++) {
    var opt = document.createElement("option");
    opt.value = i;
    if (progs && progs[i]) {
      opt.innerText = `${i} ${progs[i]}`;
    } else {
      opt.innerText = `${i}`;
    }
    if (i === progNum) {
      opt.selected = true;
    }
    selectElement.appendChild(opt);
  }
}

function createInstrumentSelectNode(curBank, curProg) {
  var container = document.createElement("div");
  var bankSelect = document.createElement("select");
  var progSelect = document.createElement("select");

  for (let i = 0; i < banks.length; i++) {
    var opt = document.createElement("option");
    opt.value = i;
    opt.innerText = `${i} ${banks[i]}`;
    if (i == curBank) {
      opt.selected = true;
    }
    bankSelect.appendChild(opt);
  }

  bankSelect.dataset.programSelect = progSelect;

  let progs = curBank ? programs[curBank] : programs[0];
  setupProgramSelect(curBank, curProg, progSelect)

  bankSelect.addEventListener("change", function() { setupProgramSelect(this.selectedIndex, this.nextElementSibling.selectedIndex, this.nextElementSibling); });

  container.appendChild(bankSelect);
  container.appendChild(progSelect);

  return container;
}

function createFileNode(file, parent, tracks) {
  var root = document.createElement("div");

  var title = document.createElement("span");
  title.innerText = file.name;

  var trackList = document.createElement("ul");
  [...tracks].forEach((item, i) => {
    var trackName = document.createElement("li");
    trackName.innerText = `Track ${i}: ${item.name}`;
    trackList.appendChild(trackName);
    trackList.appendChild(createInstrumentSelectNode(item.bankCoarse || 0, item.program || 0));
  });

  root.appendChild(title);
  root.appendChild(trackList);
  parent.appendChild(root);
}

function getTracks(file) {
  return file.arrayBuffer().then(function(arrBuffer) {
    const buffer = new Uint8ClampedArray(arrBuffer);
    console.log("buffer", buffer);
    console.log("first 4 bytes", buffer[0], buffer[1], buffer[2], buffer[3]);
    const midi = midiFile.parseMidi(buffer);
    console.log(midi.tracks);

    let trackInfos = [];

    for (let trackIdx = 0; trackIdx < midi.tracks.length; trackIdx++) {
        let track = midi.tracks[trackIdx];
        // OK, so for each track, we need to go through every single event in it
        // (Really, just the events at the beginning of the track)
        // and look for these events:
        // - trackName
        // - programChange
        // - bank select (controller, controllerType: 32
        let trackInfo = {};
        for (const event of track) {
          if (event.type === "trackName") {
            trackInfo.name = event.text;
          } else if (event.type === "programChange") {
            trackInfo.program = event.programNumber;
          } else if (event.type === "controller" && event.controllerType == 0) {
            trackInfo.bankCoarse = event.value;
          } else if (event.type === "controller" && event.controllerType == 32) {
            trackInfo.bankFine = event.value;
          } else if (event.deltaTime != 0) {
            break;
          }
        }
        trackInfos.push(trackInfo);
    }
    return trackInfos;
  });
}

init();
