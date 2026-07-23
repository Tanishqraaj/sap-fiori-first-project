sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"projectstudent/test/integration/pages/StudentsList.gen",
	"projectstudent/test/integration/pages/StudentsObjectPage.gen"
], function (JourneyRunner, StudentsListGenerated, StudentsObjectPageGenerated) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('projectstudent') + '/test/flp.html#app-preview',
        pages: {
			onTheStudentsListGenerated: StudentsListGenerated,
			onTheStudentsObjectPageGenerated: StudentsObjectPageGenerated
        },
        async: true
    });

    return runner;
});

