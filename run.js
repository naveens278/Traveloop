const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

console.log('==============================================');
console.log('       Starting Traveloop Application');
console.log('==============================================\n');

// --- CLEANUP SCRIPT TO FIX ERRORS ---
const badPackageJson = path.join(__dirname, 'package.json');
if (fs.existsSync(badPackageJson) && fs.statSync(badPackageJson).isDirectory()) {
  console.log('Fixing EISDIR error: Removing invalid package.json folder...');
  fs.rmSync(badPackageJson, { recursive: true, force: true });
}

const oldMainJs = path.join(__dirname, 'frontend', 'src', 'main.js');
if (fs.existsSync(oldMainJs)) fs.rmSync(oldMainJs, { force: true });

const oldAppJs = path.join(__dirname, 'frontend', 'src', 'App.js');
if (fs.existsSync(oldAppJs)) fs.rmSync(oldAppJs, { force: true });
// ------------------------------------

const isWin = /^win/.test(process.platform);
const npmCommand = isWin ? 'npm.cmd' : 'npm';

console.log('Checking and installing dependencies (this may take a minute)...\n');

function runCommand(command, args, cwd) {
  return new Promise((resolve, reject) => {
    const proc = spawn(command, args, { cwd, stdio: 'inherit', shell: true });
    proc.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`Process in ${cwd} exited with code ${code}`));
    });
  });
}

async function start() {
  try {
    // Start Backend
    console.log('Starting Backend...');
    const backend = spawn('node', ['server.js'], {
      cwd: path.join(__dirname, 'backend'),
      shell: true
    });

    const logStream = fs.createWriteStream(path.join(__dirname, 'backend.log'));
    backend.stdout.pipe(logStream);
    backend.stderr.pipe(logStream);
    backend.stdout.pipe(process.stdout);
    backend.stderr.pipe(process.stderr);

    backend.on('error', (err) => {
      console.error('Failed to start backend process:', err);
    });

    backend.on('exit', (code) => {
      if (code !== 0) console.error(`Backend process exited with code ${code}`);
    });

    // Start Frontend
    console.log('Starting Frontend...');
    const frontend = spawn(npmCommand, ['run', 'dev'], {
      cwd: path.join(__dirname, 'frontend'),
      stdio: 'inherit',
      shell: true
    });

    frontend.on('error', (err) => {
      console.error('Failed to start frontend process:', err);
    });

    frontend.on('exit', (code) => {
      if (code !== 0) console.error(`Frontend process exited with code ${code}`);
    });

    process.on('SIGINT', () => {
      console.log('\nShutting down servers...');
      backend.kill();
      frontend.kill();
      process.exit();
    });

  } catch (error) {
    console.error('Failed to start application:', error);
  }
}

start();
