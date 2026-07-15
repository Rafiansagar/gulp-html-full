const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const autoprefixer = require('gulp-autoprefixer');
const sourcemaps = require('gulp-sourcemaps');
const cleanCSS = require('gulp-clean-css');
const babel = require('gulp-babel');
const concat = require('gulp-concat');
const uglify = require('gulp-uglify');
const rename = require('gulp-rename');
const fileInclude = require('gulp-file-include');
const htmlBeautify = require('gulp-html-beautify');
const { deleteSync } = require('del');

const paths = {
  scss: { src: 'src/assets/scss/**/*.scss', dest: 'assets/css' },
  js: { src: 'src/assets/js/**/*.js', dest: 'assets/js' },
  html: { src: ['src/**/*.html', '!src/partials/**', '!src/components/**'], dest: '.' },
  assets: { src: 'src/assets/{fonts,images,vendors}/**/*', dest: 'assets' },
};

function scss() {
  return gulp.src(paths.scss.src)
    .pipe(sourcemaps.init())
    .pipe(sass().on('error', sass.logError))
    .pipe(autoprefixer())
    .pipe(cleanCSS())
    .pipe(rename({ extname: '.min.css' }))
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(paths.scss.dest));
}

function js() {
  return gulp.src(paths.js.src)
    .pipe(sourcemaps.init())
    .pipe(babel({ presets: ['@babel/env'] }))
    .pipe(concat('main.min.js'))
    .pipe(uglify())
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(paths.js.dest));
}

function html() {
  return gulp.src(paths.html.src)
    .pipe(fileInclude({ prefix: '@@', basepath: '@file' }))
    .pipe(htmlBeautify({ indent_size: 4, preserve_newlines: false }))
    .pipe(gulp.dest(paths.html.dest));
}

function clean(cb) {
  deleteSync(['assets']);
  cb();
}

function copyAssets() {
  return gulp.src(paths.assets.src)
    .pipe(gulp.dest(paths.assets.dest));
}

function watch() {
  gulp.watch(paths.scss.src, scss);
  gulp.watch(paths.js.src, js);
  gulp.watch(paths.html.src, html);
  gulp.watch('src/partials/**/*.html', html);
  gulp.watch('src/components/**/*.html', html);
  gulp.watch(paths.assets.src, copyAssets);
}

const build = gulp.series(clean, gulp.parallel(scss, js, html, copyAssets));

exports.scss = scss;
exports.js = js;
exports.html = html;
exports.copyAssets = copyAssets;
exports.clean = clean;
exports.watch = watch;
exports.build = build;
exports.default = gulp.series(build, watch);
