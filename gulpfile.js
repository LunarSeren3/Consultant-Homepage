const gulp = require('gulp');
const fileinclude = require('gulp-file-include');

const paths = {
  scripts: {
    src: './',
    dest: './'
  }
};

async function includeHTML() {
  return gulp.src(['*.html', '!nav.html'])
    .pipe(fileinclude({
      prefix: '@@',
      basepath: '@file'
    }))
    .pipe(gulp.dest(paths.scripts.dest));
};

exports.default = includeHTML


