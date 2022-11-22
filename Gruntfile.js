module.exports = function (grunt) {

    // Project configuration.
    grunt.initConfig({
        markdown: {
          all: {
            files: [
              {
                expand:true,
                src: '*.md',
                dest: 'docs/html/',
                ext: '.html'
              }
            ]
          }
        }
    });

    // Load the plugin that provides the "uglify" task.
    grunt.loadNpmTasks('grunt-markdown');
    grunt.registerTask('default', ['markdown']);

};
