sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/redeia/parametrizacion/avisosproveedores/test/integration/pages/AvisosProveedoresList",
	"com/redeia/parametrizacion/avisosproveedores/test/integration/pages/AvisosProveedoresObjectPage"
], function (JourneyRunner, AvisosProveedoresList, AvisosProveedoresObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/redeia/parametrizacion/avisosproveedores') + '/test/flp.html#app-preview',
        pages: {
			onTheAvisosProveedoresList: AvisosProveedoresList,
			onTheAvisosProveedoresObjectPage: AvisosProveedoresObjectPage
        },
        async: true
    });

    return runner;
});

