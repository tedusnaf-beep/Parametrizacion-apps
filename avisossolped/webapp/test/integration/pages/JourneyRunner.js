sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/redeia/parametrizacion/avisossolped/test/integration/pages/AvisosSOLPEDList",
	"com/redeia/parametrizacion/avisossolped/test/integration/pages/AvisosSOLPEDObjectPage"
], function (JourneyRunner, AvisosSOLPEDList, AvisosSOLPEDObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/redeia/parametrizacion/avisossolped') + '/test/flp.html#app-preview',
        pages: {
			onTheAvisosSOLPEDList: AvisosSOLPEDList,
			onTheAvisosSOLPEDObjectPage: AvisosSOLPEDObjectPage
        },
        async: true
    });

    return runner;
});

