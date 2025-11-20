var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_PreeklampsiaDIY2025_1 = new ol.format.GeoJSON();
var features_PreeklampsiaDIY2025_1 = format_PreeklampsiaDIY2025_1.readFeatures(json_PreeklampsiaDIY2025_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PreeklampsiaDIY2025_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PreeklampsiaDIY2025_1.addFeatures(features_PreeklampsiaDIY2025_1);
var lyr_PreeklampsiaDIY2025_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PreeklampsiaDIY2025_1, 
                style: style_PreeklampsiaDIY2025_1,
                popuplayertitle: 'Preeklampsia DIY 2025',
                interactive: true,
    title: 'Preeklampsia DIY 2025<br />\
    <img src="styles/legend/PreeklampsiaDIY2025_1_0.png" /> Sangat Sedikit<br />\
    <img src="styles/legend/PreeklampsiaDIY2025_1_1.png" /> Sedikit<br />\
    <img src="styles/legend/PreeklampsiaDIY2025_1_2.png" /> Sedang<br />\
    <img src="styles/legend/PreeklampsiaDIY2025_1_3.png" /> Tinggi<br />\
    <img src="styles/legend/PreeklampsiaDIY2025_1_4.png" /> Sangat tinggi<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_PreeklampsiaDIY2025_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_PreeklampsiaDIY2025_1];
lyr_PreeklampsiaDIY2025_1.set('fieldAliases', {'NAME_2': 'NAME_2', 'Kabupaten': 'Kabupaten', 'Kepadatan': 'Kepadatan', 'Risiko Rendah': 'Risiko Rendah', 'Risiko Sedang': 'Risiko Sedang', 'Risiko Tinggi': 'Risiko Tinggi', 'Total Kasus': 'Total Kasus', 'Luas Wilayah': 'Luas Wilayah', });
lyr_PreeklampsiaDIY2025_1.set('fieldImages', {'NAME_2': 'TextEdit', 'Kabupaten': 'TextEdit', 'Kepadatan': 'TextEdit', 'Risiko Rendah': 'TextEdit', 'Risiko Sedang': 'TextEdit', 'Risiko Tinggi': 'TextEdit', 'Total Kasus': 'TextEdit', 'Luas Wilayah': 'TextEdit', });
lyr_PreeklampsiaDIY2025_1.set('fieldLabels', {'NAME_2': 'no label', 'Kabupaten': 'inline label - visible with data', 'Kepadatan': 'inline label - visible with data', 'Risiko Rendah': 'inline label - visible with data', 'Risiko Sedang': 'inline label - visible with data', 'Risiko Tinggi': 'inline label - visible with data', 'Total Kasus': 'inline label - visible with data', 'Luas Wilayah': 'inline label - visible with data', });
lyr_PreeklampsiaDIY2025_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});