const gulp = require ('gulp');
const sass = require ('gulp-sass')(require('sass'));
const imagemin = require('gulp-imagemin');
const GulpUglify = require('gulp-uglify');

exports.compilaSass = function(){
    return gulp.src('./src/*.scss')
    .pipe (sass())
    .pipe (gulp.dest('./dist/css'));
}

exports.compImage = function(){
    return gulp.src('./src/images/*.{png,jpg}', { encoding: false } )
    .pipe (imagemin())
    .pipe (gulp.dest('./dist/images'));
}

exports.compScript = function(){
    return gulp.src('./src/*.js')
    .pipe (GulpUglify())
    .pipe (gulp.dest('./dist/js'));
}
