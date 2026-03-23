sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/redeia/parametrizacion/usuariouoexp/test/integration/pages/UsuarioUOEXPList",
	"com/redeia/parametrizacion/usuariouoexp/test/integration/pages/UsuarioUOEXPObjectPage"
], function (JourneyRunner, UsuarioUOEXPList, UsuarioUOEXPObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/redeia/parametrizacion/usuariouoexp') + '/test/flp.html#app-preview',
        pages: {
			onTheUsuarioUOEXPList: UsuarioUOEXPList,
			onTheUsuarioUOEXPObjectPage: UsuarioUOEXPObjectPage
        },
        async: true
    });

    return runner;
});

