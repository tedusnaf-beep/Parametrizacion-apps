sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/redeia/parametrizacion/aprobacion/test/integration/pages/AprobacionList",
	"com/redeia/parametrizacion/aprobacion/test/integration/pages/AprobacionObjectPage"
], function (JourneyRunner, AprobacionList, AprobacionObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/redeia/parametrizacion/aprobacion') + '/test/flp.html#app-preview',
        pages: {
			onTheAprobacionList: AprobacionList,
			onTheAprobacionObjectPage: AprobacionObjectPage
        },
        async: true
    });

    return runner;
});

