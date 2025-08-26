const gulp = require('gulp');
const concat = require('gulp-concat');
const cssmin = require('gulp-cssmin');
const rename = require('gulp-rename');
const uglify = require('gulp-uglify');
const sass = require('gulp-sass')(require('sass')); // usando o "sass" oficial
const browserSync = require('browser-sync').create();

// --------------------
// Task: CSS das bibliotecas
// --------------------
function tarefasCSS() {
  return gulp.src([
      './node_modules/bootstrap/dist/css/bootstrap.css',
      './vendor/owl/css/owl.css',
      './node_modules/@fortawesome/fontawesome-free/css/all.css'
    ], { allowEmpty: true })
    .pipe(concat('libs.css'))
    .pipe(cssmin())
    .pipe(rename({ suffix: '.min' }))
    .pipe(gulp.dest('./dist/css'))
    .pipe(browserSync.stream());
}

// --------------------
// Task: CSS custom (caso tenha css puro fora do SCSS)
// --------------------
function tarefasCustomCSS() {
  return gulp.src('css/style.css', { allowEmpty: true })
    .pipe(rename({ suffix: '.min' }))
    .pipe(cssmin())
    .pipe(gulp.dest('dist/css'))
    .pipe(browserSync.stream());
}

// --------------------
// Task: Compilar SASS
// --------------------
function tarefasSASS() {
  return gulp.src('./src/scss/**/*.scss', { allowEmpty: true })
    .pipe(sass().on('error', sass.logError)) // compila SCSS → CSS
    .pipe(rename({ suffix: '.min' }))
    .pipe(gulp.dest('./dist/css'))
    .pipe(browserSync.stream());
}

// --------------------
// Task: JS das bibliotecas
// --------------------
function tarefasJS() {
  return gulp.src([
      './vendor/jquery/jquery-3.7.1.js',
      './vendor/owl/js/owl.js',
      './vendor/bootstrap/js/bootstrap.js'
    ], { allowEmpty: true })
    .pipe(concat('libs.js'))
    .pipe(uglify())
    .pipe(rename({ suffix: '.min' }))
    .pipe(gulp.dest('./dist/js'))
    .pipe(browserSync.stream());
}

// --------------------
// Task: Imagens
// --------------------
function tarefasImagem() {
  return gulp.src('assets/images/**/*', { allowEmpty: true })
    .pipe(gulp.dest('dist/images'))
    .pipe(browserSync.stream());
}

// --------------------
// Task: Fontes FontAwesome
// --------------------
function tarefasFonts() {
  return gulp.src('node_modules/@fortawesome/fontawesome-free/webfonts/*', { allowEmpty: true })
    .pipe(gulp.dest('dist/webfonts'));
}

// --------------------
// Task: BrowserSync + Watchers
// --------------------
function serve() {
  browserSync.init({
    server: { baseDir: './' }
  });

  gulp.watch('css/**/*.css', tarefasCustomCSS);
  gulp.watch('src/scss/**/*.scss', tarefasSASS);
  gulp.watch('vendor/**/*.js', tarefasJS);
  gulp.watch('assets/images/**/*', tarefasImagem);
  gulp.watch('*.html').on('change', browserSync.reload);
}

// --------------------
// Exportando tasks
// --------------------
exports.styles = gulp.series(tarefasCSS, tarefasCustomCSS, tarefasSASS);
exports.scripts = tarefasJS;
exports.images = tarefasImagem;
exports.fonts = tarefasFonts;
exports.serve = serve;
exports.sass = tarefasSASS;

// Task padrão: roda tudo
exports.default = gulp.series(
  tarefasCSS,
  tarefasCustomCSS,
  tarefasSASS,
  tarefasJS,
  tarefasImagem,
  tarefasFonts,
  serve
);
