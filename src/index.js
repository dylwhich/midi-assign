const midiFile = require('midi-file');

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

function createFileNode(file, parent, tracks) {
  var root = document.createElement("div");

  var title = document.createElement("span");
  title.innerText = file.name;

  var trackList = document.createElement("ul");
  [...tracks].forEach((item, i) => {
    var trackName = document.createElement("li");
    trackName.innerText = item;
    trackList.appendChild(trackName);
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
    return ["a", "b", "c"];
  });
}

init();
