// Prepare a production deploy from a local clone, in one command:
//
//   npm run prepare-deploy
//
// Pulls the latest main, builds the frontend, and commits + pushes the
// build output. The production server has no npm and never builds; the
// server's deploy.sh pulls and syncs the build into the web root.
//
// The build is force-added: public/build is gitignored in this repo, so
// a plain `git add public/build` would stage nothing. The commit carries
// only the build output, so the server gets exactly what was built here.
//
// Steps stop at the first failure, except the commit: when the build
// changed nothing there is nothing to commit, and the push still runs
// so any earlier unpushed commits are not stranded.
import { execSync } from 'node:child_process';

const run = (command, { allowFail = false } = {}) => {
    console.log(`\n> ${command}`);
    try {
        execSync(command, { stdio: 'inherit' });
    } catch {
        if (!allowFail) {
            console.error(`\nStopped: "${command}" failed. Fix the problem above and run again.`);
            process.exit(1);
        }
        console.log('(nothing to commit here, continuing)');
    }
};

run('git pull');
run('npm run build');
run('git add -f public/build');
run('git commit -m "Production frontend build"', { allowFail: true });
run('git push');

console.log('\nPrepare deploy done. On the server, run: bash deploy.sh');
