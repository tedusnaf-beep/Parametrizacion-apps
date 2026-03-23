sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/redeia/parametrizacion/plazos/test/integration/pages/PlazosList",
	"com/redeia/parametrizacion/plazos/test/integration/pages/PlazosObjectPage"
], function (JourneyRunner, PlazosList, PlazosObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/redeia/parametrizacion/plazos') + '/test/flp.html#app-preview',
        pages: {
			onThePlazosList: PlazosList,
			onThePlazosObjectPage: PlazosObjectPage
        },
        async: true
    });

    return runner;
});

