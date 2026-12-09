const midiFile = require('midi-file');

const banks = [
  "General MIDI",
  "MAGFest",
  "MMX",
  "Z3"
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
{
  11: "Vibraphone",
  17: "Organ",
  24: "Acoustic Guitar",
  29: "Overdrive Guitar",
  30: "Distorted Guitar",
  36: "Slap Bass",
  38: "Synth Bass",
  48: "Strings",
  55: "Orchestra Hit",
  62: "Synth Brass",
  80: "Square Wave",
  81: "Saw Wave",
  82: "Synth Lead",
  83: "Synth Lead 2",
  119: "Reverse Cymbal",
},
{
  0: "Piano",
  8: "Bell",
  46: "Harp",
  47: "Timpani",
  50: "Strings",
  54: "Voice",
  56: "Trumpet",
  59: "Trumpet Octave",
  73: "Flute",
  76: "Wind",
  96: "Rain",
  122: "Water",
},
];

function init() {
  // Set up the drag-and-drop
  // Just have the entire window be the drop target
  const dropZone = window;
  const uploadInput = document.getElementById("upload-input");
  const saveAllButton = document.getElementById("save-all-button");

  dropZone.addEventListener("drop", dropHandler);
  dropZone.addEventListener("dragover", dragOverHandler);

  uploadInput.addEventListener("change", uploadHandler, false);

  saveAllButton.addEventListener("click", downloadAllMidiFiles);

  window.fileNodeMap = new Map();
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
  [...fileList].forEach((item, i) => {
    handleMidiFile(item);
  });
}

function getDefaultChannelSettings() {
  var settings = [];
  for (var n = 0; n < 16; n++) {
    settings.push({percussion: (n === 9) ? true : false});
  }
  return settings;
}

function handleMidiFile(file) {
  const filesContainer = document.getElementById("files-container");

  getTracks(file).then(function(res) {
    let midi = res[0];
    let tracks = res[1];
    let isNew = false;
    if (!window.fileNodeMap[file.name]) {
      isNew = true;
      window.fileNodeMap[file.name] = {
        node: null,
        midi: midi,
        tracks: tracks,
        downloadName: file.name,
        channelSettings: getDefaultChannelSettings(),
      };
    }

    let node = createFileNode(file, tracks);
    if (isNew) {
      filesContainer.appendChild(node);
      window.fileNodeMap[file.name].node = node;
    } else {
      // Replace existing node if one exists
      filesContainer.replaceChild(node, window.fileNodeMap[file.name].node);
      window.fileNodeMap[file.name].node = node;
      window.fileNodeMap[file.name].midi = midi;
      window.fileNodeMap[file.name].tracks = tracks;
      window.fileNodeMap[file.name].downloadName = file.name;
    }

    /*for (var track in tracks) {
      if (track.indexes.percOverrideIdxs.length == 4 && track.indexes.percOverrideIdxs[3] != -1) {
        // ???
      }
    }*/
  });
}

function setupProgramSelect(bankNum, progNum, selectElement) {
  // Clear old values
  while (selectElement.firstChild) {
    selectElement.removeChild(selectElement.lastChild);
  }

  // Add the new values
  let progs = bankNum ? programs[bankNum] : programs[0];

  if (Array.isArray(progs)) {
    for (let i = 0; i < 128; i++) {
      if (progs && progs[i]) {
        var opt = document.createElement("option");
        opt.value = i;
        opt.innerText = `${i} ${progs[i]}`;
        if (i == progNum) {
          opt.selected = true;
        }
        selectElement.appendChild(opt);
      }
    }
  } else if (typeof progs === "object") {
    for (var i in progs) {
      let opt = document.createElement("option");
      opt.value = i;

      opt.innerText = `${i} ${progs[i]}`;

      if (i == progNum) {
        opt.selected = true;
      }
      selectElement.appendChild(opt);
    }
  }
}

function createInstrumentSelectNode(curBank, curProg, cb) {
  var container = document.createElement("span");
  var bankSelect = document.createElement("select");
  var progSelect = document.createElement("select");

  bankSelect.classList.add("bank");
  progSelect.classList.add("program");

  for (let i = 0; i < banks.length; i++) {
    var opt = document.createElement("option");
    opt.value = i;
    opt.innerText = `${i} ${banks[i]}`;
    if (i == curBank) {
      opt.selected = true;
    }
    bankSelect.appendChild(opt);
  }

  if (curBank && curBank >= banks.length) {
    var opt = document.createElement("option");
    opt.value = curBank;
    opt.innerText = `${curBank}`;
    opt.selected = true;
    bankSelect.appendChild(opt);
  }

  bankSelect.dataset.programSelect = progSelect;

  let progs = curBank ? programs[curBank] : programs[0];
  setupProgramSelect(curBank, curProg, progSelect)

  bankSelect.addEventListener("change", function() { setupProgramSelect(this.value, this.nextElementSibling.value, this.nextElementSibling); cb(this.value, this.nextElementSibling.value); });
  progSelect.addEventListener("change", function() { cb(this.previousElementSibling.value, this.value); });

  container.appendChild(bankSelect);
  container.appendChild(progSelect);

  return container;
}

function createChannelSelectNode(curChannel, channelSettings, cb) {
  var root = document.createElement("span");
  var percBox = document.createElement("input");
  percBox.type = "checkbox";
  percBox.value = "percussion";
  percBox.checked = channelSettings[curChannel].percussion;
  percBox.classList.add("perc-select");
  percBox.title = "Override Percussion";

  var select = document.createElement("select");
  for (let i = 0; i < 16; i++) {
    var item = document.createElement("option");
    if (i == 9) {
      item.innerText = `Percussion (9)`;
    } else {
      item.innerText = `Channel ${i}`;
    }
    item.value = i;
    if (i == curChannel) {
      item.selected = true;
    }
    select.appendChild(item);
  }
  select.classList.add("channel");

  select.addEventListener("change", function() { cb(parseInt(this.value, this.nextSibling.checked ? true : false)); });
  percBox.addEventListener("change", function() { cb(parseInt(this.previousSibling.value, this.checked ? true : false)); });

  root.appendChild(select);
  root.appendChild(percBox);

  return root;
}

function createFileNode(file, tracks) {
  var root = document.createElement("div");
  root.classList.add("song");
  root.dataset.fileName = file.name;

  var nameChangeBox = document.createElement("span");
  var nameChangeLabel = document.createElement("label");
  nameChangeLabel.innerText = "File name: ";

  var nameChangeInput = document.createElement("input");
  nameChangeInput.type = "text";
  nameChangeInput.value = file.name;

  let nameChangeCb = () => { window.fileNodeMap[file.name].downloadName = nameChangeInput.value; };
  nameChangeInput.addEventListener("change", nameChangeCb);
  nameChangeLabel.appendChild(nameChangeInput);
  nameChangeBox.appendChild(nameChangeLabel);

  var trackList = document.createElement("ul");
  [...tracks].forEach((item, i) => {
    var listItem = document.createElement("li");
    var itemContainer = document.createElement("div");
    itemContainer.classList.add("track");

    var trackName = document.createElement("span");
    trackName.innerText = `Track ${i}: ${item.name || "<Untitled Track>"}`;
    itemContainer.appendChild(trackName);

    if (item.noteCh != -1) {
      let curCh = item.newChannel || item.noteCh;
      itemContainer.appendChild(createChannelSelectNode(curCh, window.fileNodeMap[file.name].channelSettings,
        function(ch, isPerc) {
        item.newChannel = ch;
      }));
    }

    if (item.instName) {
      var instName = document.createElement("span");
      instName.innerText = `${item.instName}`;
      itemContainer.appendChild(instName);
    }

    if (item.program !== undefined || item.bankCoarse !== undefined || item.bankFine !== undefined) {
      itemContainer.appendChild(
        createInstrumentSelectNode(
          (item.bankCoarse || 0) << 7 | (item.bankFine || 0),
          item.program || 0,
          function(bank, prog) {
            let info = window.fileNodeMap[file.name];
            info.tracks[i].newBank = parseInt(bank);
            info.tracks[i].newProg = parseInt(prog);
          }
      ));
    } else if (item.noteCh != -1) {
      listItem.classList.add("not-set");
      let addNewButton = document.createElement("button");
      addNewButton.innerText = "+";
      addNewButton.addEventListener("click", () => { handleAddSettingButton(addNewButton, file.name, i); });
      itemContainer.appendChild(addNewButton);
    }
    listItem.appendChild(itemContainer);
    trackList.appendChild(listItem);
  });

  var saveButton = document.createElement("button");
  saveButton.innerText = "Save";
  saveButton.id = "btn-save";
  saveButton.addEventListener("click", function() { downloadMidiFile(file.name); });

  root.appendChild(document.createElement("br"));
  root.appendChild(saveButton);
  root.appendChild(nameChangeBox);
  root.appendChild(document.createElement("br"));
  root.appendChild(trackList);

  return root;
}

function handleAddSettingButton(addNewButton, name, trackNum) {
  let container = addNewButton.parentNode;
  let node = window.fileNodeMap[name].tracks[trackNum];
  // make a new instrument select and swap this button out for it
  container.replaceChild(createInstrumentSelectNode(0, 0, function(bank, prog) {
    node.newBank = bank;
    node.newProg = prog;
    console.log(`newBank = ${bank}, newProg = ${prog} for song ${name}`);
  }), addNewButton);
  node.newBank = 0;
  node.newProg = 0;
}

function getTracks(file) {
  console.log("file", file);
  return file.arrayBuffer().then(function(arrayBuffer) {
    let buffer = new Uint8Array(arrayBuffer);
    const midi = midiFile.parseMidi(buffer);
    console.log(file.name, midi.tracks);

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
        let nameIdx = -1;
        let progIdx = -1;
        let bankCoarseIdx = -1;
        let bankFineIdx = -1;
        let instIdx = -1;
        let noteCh = -1;
        let percOverrideIdxs = [-1, -1, -1, -1];
        let percOverrideStack = [];

        let gmOnOffIdx = -1;
        let masterVolIdx = -1;
        let reverbProfileIdx = -1;
        let reverbIdx = -1;
        let attackIdx = -1;
        let decayIdx = -1;
        let sustainIdx = -1;
        let releaseIdx = -1;
        let channelVolIdx = -1;

        for (let evtIdx = 0; evtIdx < track.length; evtIdx++) {
          const event = track[evtIdx];
          if (event.type === "sysEx") {
            // master volume
            // gm on/off
          } else if (event.type === "trackName") {
            trackInfo.name = event.text;
            nameIdx = evtIdx;
          } else if (event.type === "programChange") {
            trackInfo.program = event.programNumber;
            progIdx = evtIdx;
            noteCh = event.channel;
          } else if (event.type === "controller" && event.controllerType == 7) {
            // Channel Volume (coarse)
            trackInfo.channelVolume = event.value;
            channelVolIdx = evtIdx;
          } else if (event.type === "controller" && event.controllerType == 91) {
            trackInfo.reverb = event.value;
            reverbIdx = evtIdx;
          } else if (event.type === "controller" && event.controllerType == 73) {
            // Attack
            trackInfo.attack = event.value;
            attackIdx = evtIdx;
          } else if (event.type === "controller" && event.controllerType == 75) {
            // Decay
            trackInfo.decay = event.value;
            decayIdx = evtIdx;
          } else if (event.type === "controller" && event.controllerType == 76) {
            // Sustain
            trackInfo.sustain = event.value;
            sustainIdx = evtIdx;
          } else if (event.type === "controller" && event.controllerType == 72) {
            // Release
            trackInfo.release = event.value;
            releaseIdx = evtIdx;
          } else if (event.type === "controller" && event.controllerType == 0) {
            // Bank (Coarse)
            trackInfo.bankCoarse = event.value;
            bankCoarseIdx = evtIdx;
            noteCh = event.channel;
          } else if (event.type === "controller" && event.controllerType == 32) {
            // Bank (Fine)
            trackInfo.bankFine = event.value;
            bankFineIdx = evtIdx;
            noteCh = event.channel;
          } else if (event.type === "controller" && event.controllerType == 98) {
            // NRPN# (coarse)
            if (event.value === 0) {
              percOverrideStack.push({ event: event, index: evtIdx });
            }
          } else if (event.type === "controller" && event.controllerType == 99) {
            // NRPN# (fine)
            if (percOverrideStack.length == 1 && event.value === 10) {
              percOverrideStack.push({ event: event, index: evtIdx });
            } else {
              percOverrideStack = [];
            }
          } else if (event.type === "controller" && event.controllerType == 6) {
            // Data Entry (coarse)
            if (percOverrideStack.length == 2 && event.value === 0) {
              percOverrideStack.push({ event: event, index: evtIdx });
            } else {
              percOverrideStack = [];
            }
          } else if (event.type === "controller" && event.controllerType == 38) {
            // Data Entry (fine)
            if (percOverrideStack.length == 3) {
              percOverrideStack.push({ event: event, index: evtIdx });
            } else {
              percOverrideStack = [];
            }
          } else if (event.type == "instrumentName") {
            trackInfo.instName = event.value;
            instIdx = evtIdx;
          } else if (noteCh == -1 && event.type == "noteOn" || event.type == "noteOff") {
            noteCh = event.channel;
          } else if (event.deltaTime != 0 && noteCh != -1) {
            break;
          }
        }

        if (percOverrideStack.length === 4) {
          percOverrideIdxs[0] = percOverrideStack[0].index;
          percOverrideIdxs[1] = percOverrideStack[1].index;
          percOverrideIdxs[2] = percOverrideStack[2].index;
          percOverrideIdxs[3] = percOverrideStack[3].index;
        }
        trackInfo.indexes = {name: nameIdx, prog: progIdx, bankCoarse: bankCoarseIdx, bankFine: bankFineIdx, inst: instIdx, percOverrideIdxs, attack: attackIdx, decay: decayIdx, sustain: sustainIdx, release: releaseIdx, channelVol: channelVolIdx, masterVol: masterVolIdx, gmOnOff: gmOnOffIdx, reverb: reverbIdx};
        trackInfo.noteCh = noteCh;
        trackInfos.push(trackInfo);
    }
    return [midi, trackInfos];
  });
}

function downloadAllMidiFiles() {
  for (let name in window.fileNodeMap) {
    console.log(`name: ${name}`);
    downloadMidiFile(name);
  }
}

function incrementIndexes(spliceIndex, indexes, which) {
  if (which != "gmOnOff" && indexes.gmOnOff >= spliceIndex)
  {
    indexes.gmOnOff++;
  }
  if (which != "masterVol" && indexes.masterVol >= spliceIndex) {
    indexes.masterVol++;
  }
  if (which != "percOverrideIdxs" && indexes.percOverrideIdxs && indexes.percOverrideIdxs.length === 4) {
    for (var n in indexes.percOverrideIdxs) {
      if (indexes.percOverrideIdxs[n] >= spliceIndex) {
        indexes.percOverrideIdxs[n].index++;
      }
    }
  }
  if (which != "bankCoarse" && indexes.bankCoarse >= spliceIndex) {
    indexes.bankCoarse++;
  }
  if (which != "bankFine" && indexes.bankFine >= spliceIndex) {
    indexes.bankFine++;
  }
  if (which != "prog" && indexes.prog >= spliceIndex) {
    indexes.prog++;
  }
  if (which != "nameIdx" && indexes.nameIdx >= spliceIndex) {
    indexes.nameIdx++;
  }
  if (which != "instIdx" && indexes.instIdx >= spliceIndex) {
    indexes.instIdx++;
  }
  if (which != "reverbProfile" && indexes.reverbProfile >= spliceIndex) {
    indexes.reverbProfile++;
  }
  if (which != "reverb" && indexes.reverb >= spliceIndex) {
    indexes.reverb++;
  }
  if (which != "channelVol" && indexes.channelVol >= spliceIndex) {
    indexes.channelVol++;
  }
  if (which != "attack" && indexes.attack >= spliceIndex) {
    indexes.attack++;
  }
  if (which != "decay" && indexes.decay >= spliceIndex) {
    indexes.attack++;
  }
  if (which != "sustain" && indexes.sustain >= spliceIndex) {
    indexes.sustain++;
  }
  if (which != "release" && indexes.release >= spliceIndex) {
    indexes.release++;
  }
}

// new way to handle everything:
// - just keep settings overrides, don't bother finding indexes or anything
// - have a function that reads a midi file and returns override values
// - modify those directly, then when we want to output the file, pass both the file and overrides
// and modify the file on the fly just before download
// We kind of do it like that now, but using index info. Instead do that all at once basically

// settings structure
// - global: { gm: true/false }
// - tracks: [
//   - { bank: n, program: n, trackName: "...", instrumentName: "...", channel: n}
//   ]
// - channels: [
//   - { percussion: true/false }
//   ]

function applySettingsToMidiFile(midiFile, settings) {

}

function downloadMidiFile(name) {
  let info = window.fileNodeMap[name];
  let newMidi = structuredClone(window.fileNodeMap[name].midi);

  console.log(`Downloading file ${name}...`);

  for (let i = 0; i < newMidi.tracks.length; i++) {
    let track = newMidi.tracks[i];
    let trackInfo = info.tracks[i];
    if (trackInfo.newProg !== undefined || trackInfo.newBank !== undefined || trackInfo.newChannel !== undefined) {
      console.log(`File ${name} Track ${i} was changed to ${trackInfo.newBank}, ${trackInfo.newProg}, Ch ${trackInfo.newChannel}`);

      let insertIndex = 0;
      let noteCh = trackInfo.newChannel || trackInfo.noteCh;

      if (trackInfo.newGmOnOff !== undefined) {
        if (trackInfo.indexes.gmOnOff != -1) {
          track[trackInfo.indexes.gmOnOff].value = null; // TODO
        } else {
          track.splice(insertIndex, 0, {deltaTime: 0, channel: noteCh, type: "sysEx", value: []});
          incrementIndexes(insertIndex, trackInfo.indexes, "gmOnOff");
          trackInfo.indexes.gmOnOff = insertIndex;
          insertIndex++;
        }
      }

      if (trackInfo.newMasterVol !== undefined) {
        if (trackInfo.indexes.masterVol != -1) {
          track[trackInfo.indexes.masterVol].value = null; // TODO
        } else {
          track.splice(insertIndex, 0, {deltaTime: 0, channel: noteCh, type: "sysEx", value: []});
          incrementIndexes(insertIndex, trackInfo.indexes, "masterVol");
          trackInfo.indexes.masterVol = insertIndex;
          insertIndex++;
        }
      }

      if (trackInfo.newBank !== undefined) {
        if (trackInfo.indexes.bankCoarse != -1) {
          track[trackInfo.indexes.bankCoarse].value = (trackInfo.newBank >> 7);
          console.log("updated bankCoarse", track[trackInfo.indexes.bankCoarse]);
        } else {
          track.splice(insertIndex, 0, {deltaTime: 0, channel: noteCh, controllerType: 0, type: "controller", value: (trackInfo.newBank >> 7)});
          incrementIndexes(insertIndex, trackInfo.indexes, "bankCoarse");
          trackInfo.indexes.bankCoarse = insertIndex;
          console.log("new bankCoarse", track[insertIndex]);
          insertIndex++;
        }

        if (trackInfo.indexes.bankFine != -1) {
          track[trackInfo.indexes.bankFine].value = (trackInfo.newBank & 0x7F);
          console.log("updated bankFine", track[trackInfo.indexes.bankFine]);
        } else {
          track.splice(insertIndex, 0, {deltaTime: 0, channel: noteCh, controllerType: 32, type: "controller", value: (trackInfo.newBank & 0x7F)});
          incrementIndexes(insertIndex, trackInfo.indexes, "bankFine");
          trackInfo.indexes.bankFine = insertIndex;
          console.log("new bankFine", track[insertIndex]);
          insertIndex++;
        }
      }

      if (trackInfo.newProg !== undefined) {
        if (trackInfo.indexes.prog != -1) {
          // program index is known, just edit the event
          console.log("original prog", track[trackInfo.indexes.prog]);
          track[trackInfo.indexes.prog].programNumber = trackInfo.newProg;
          console.log("updated prog", track[trackInfo.indexes.prog]);
        } else {
          track.splice(insertIndex, 0, {deltaTime: 0, channel: noteCh, type: "programChange", programNumber: trackInfo.newProg});
          incrementIndexes(insertIndex, trackInfo.indexes, "prog");
          trackInfo.indexes.prog = insertIndex;
          console.log("new prog", track[insertIndex]);
          insertIndex++;
        }
      }

      if (trackInfo.newReverbProfile !== undefined) {
        if (trackInfo.indexes.reverbProfile != -1) {

        } else {

        }
      }

      if (trackInfo.newReverb !== undefined) {
        if (trackInfo.indexes.reverb != -1) {
          track[trackInfo.indexes.reverb].value = (trackInfo.newReverb & 0x7F);
        } else {
          track.splice(insertIndex, 0, {deltaTime: 0, channel: noteCh, controllerType: 91, type: "controller", value: trackInfo.newReverb});
          incrementIndexes(insertIndex, trackInfo.indexes, "reverb");
          trackInfo.indexes.reverb = insertIndex;
          insertIndex++;
        }
      }

      if (trackInfo.newChannelVol !== undefined) {
        if (trackInfo.indexes.channelVol != -1) {
          track[trackInfo.indexes.channelVol].value = (trackInfo.newChannelVol & 0x7F);
        } else {
          track.splice(insertIndex, 0, {deltaTime: 0, channel: noteCh, type: "controller", controllerType: 7, value: (trackInfo.new & 0x7F)});
          incrementIndexes(insertIndex, trackInfo.indexes, "channelVol");
          trackInfo.indexes.channelVol = insertIndex;
          insertIndex++;
        }
      }

      if (trackInfo.newAttack !== undefined) {
        if (trackInfo.indexes.attack != -1) {
          track[trackInfo.indexes.attack].value = (trackInfo.newAttack & 0x7F);
        } else {
          track.splice(insertIndex, 0, {deltaTime: 0, channel: noteCh, type: "controller", controllerType: 74, value: (trackInfo.newAttack & 0x7F)});
          incrementIndexes(insertIndex, trackInfo.indexes, "attack");
          trackInfo.indexes.attack = insertIndex;
          insertIndex++;
        }
      }
      if (trackInfo.newDecay !== undefined) {
        if (trackInfo.indexes.decay != -1) {
          track[trackInfo.indexes.decay].value = (trackInfo.newDecay & 0x7F);
        } else {
          track.splice(insertIndex, 0, {deltaTime: 0, channel: noteCh, type: "controller", controllerType: 75, value: (trackInfo.newDecay & 0x7F)});
          incrementIndexes(insertIndex, trackInfo.indexes, "decay");
          trackInfo.indexes.decay = insertIndex;
          insertIndex++;
        }
      }
      if (trackInfo.newSustain !== undefined) {
        if (trackInfo.indexes.sustain != -1) {
          track[trackInfo.indexes.sustain].value = (trackInfo.newSustain & 0x7F);
        } else {
          track.splice(insertIndex, 0, {deltaTime: 0, channel: noteCh, type: "controller", controllerType: 76, value: (trackInfo.newSustain & 0x7F)});
          incrementIndexes(insertIndex, trackInfo.indexes, "sustain");
          trackInfo.indexes.sustain = insertIndex;
          insertIndex++;
        }
      }
      if (trackInfo.newRelease !== undefined) {
        if (trackInfo.indexes.release != -1) {
          track[trackInfo.indexes.release].value = (trackInfo.newRelease & 0x7F);
        } else {
          track.splice(insertIndex, 0, {deltaTime: 0, channel: noteCh, type: "controller", controllerType: 72, value: (trackInfo.newRelease & 0x7F)});
          incrementIndexes(insertIndex, trackInfo.indexes, "release");
          trackInfo.indexes.release = insertIndex;
          insertIndex++;
        }
      }

      if (trackInfo.newChannel !== undefined && trackInfo.newChannel != -1) {
        let changed = 0;
        for (let evtIdx = 0; evtIdx < track.length; evtIdx++) {
          if (track[evtIdx].channel !== undefined) {
            track[evtIdx].channel = trackInfo.newChannel;
            changed++;
          }
        }
        console.log(`Updated ${changed} of ${track.length} events to new channel ${trackInfo.newChannel}`);
      }
    } else {
      console.log(`File ${name} Track ${i} was not changed`);
    }
  }

  console.log("download file", info);

  let downloadName = window.fileNodeMap[name].downloadName;
  if (!downloadName) {
    downloadName = name;
  }
  if (!downloadName.endsWith(".mid") && !downloadName.endsWith(".midi")) {
    downloadName += ".mid";
  }

  const midiOutData = Buffer.from(midiFile.writeMidi(newMidi));
  const link = document.createElement("a");
  const blob = new Blob([midiOutData], {type: "audio/midi"});
  const url = URL.createObjectURL(blob);
  link.setAttribute("href", url);
  link.setAttribute("download", downloadName);
  link.click();

  window.fileNodeMap[name].midi = newMidi;
}

init();
