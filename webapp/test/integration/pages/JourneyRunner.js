sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"travels/test/integration/pages/TravelList",
	"travels/test/integration/pages/TravelObjectPage"
], function (JourneyRunner, TravelList, TravelObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('travels') + '/test/flpSandbox.html#travels-tile',
        pages: {
			onTheTravelList: TravelList,
			onTheTravelObjectPage: TravelObjectPage
        },
        async: true
    });

    return runner;
});

