sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/redeia/parametrizacion/compradortrabajoterceros/test/integration/pages/CompradorTrabajoTercerosList",
	"com/redeia/parametrizacion/compradortrabajoterceros/test/integration/pages/CompradorTrabajoTercerosObjectPage"
], function (JourneyRunner, CompradorTrabajoTercerosList, CompradorTrabajoTercerosObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/redeia/parametrizacion/compradortrabajoterceros') + '/test/flp.html#app-preview',
        pages: {
			onTheCompradorTrabajoTercerosList: CompradorTrabajoTercerosList,
			onTheCompradorTrabajoTercerosObjectPage: CompradorTrabajoTercerosObjectPage
        },
        async: true
    });

    return runner;
});

