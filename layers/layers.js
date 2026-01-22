var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_PURWOREJOBNRR_1 = new ol.format.GeoJSON();
var features_PURWOREJOBNRR_1 = format_PURWOREJOBNRR_1.readFeatures(json_PURWOREJOBNRR_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PURWOREJOBNRR_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PURWOREJOBNRR_1.addFeatures(features_PURWOREJOBNRR_1);
var lyr_PURWOREJOBNRR_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PURWOREJOBNRR_1, 
                style: style_PURWOREJOBNRR_1,
                popuplayertitle: 'PURWOREJO BNRR',
                interactive: true,
    title: 'PURWOREJO BNRR<br />\
    <img src="styles/legend/PURWOREJOBNRR_1_0.png" /> Perkebunan / Kebun<br />\
    <img src="styles/legend/PURWOREJOBNRR_1_1.png" /> Sawah<br />\
    <img src="styles/legend/PURWOREJOBNRR_1_2.png" /> Semak Belukar / Alang Alang<br />\
    <img src="styles/legend/PURWOREJOBNRR_1_3.png" /> Tegalan/Ladang<br />\
    <img src="styles/legend/PURWOREJOBNRR_1_4.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_PURWOREJOBNRR_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_PURWOREJOBNRR_1];
lyr_PURWOREJOBNRR_1.set('fieldAliases', {'FID_PURWOR': 'FID_PURWOR', 'ID': 'ID', 'Kabupaten_': 'Kabupaten_', 'kode': 'kode', 'Ibukota': 'Ibukota', 'Dsr_Hukum': 'Dsr_Hukum', 'Provinsi': 'Provinsi', 'Bupati_Wal': 'Bupati_Wal', 'Wakil': 'Wakil', 'Batas_Utar': 'Batas_Utar', 'Batas_Sela': 'Batas_Sela', 'Batas_Bara': 'Batas_Bara', 'Batas_Timu': 'Batas_Timu', 'Lmb_Geo': 'Lmb_Geo', 'REMARK': 'REMARK', 'OBJECTID': 'OBJECTID', 'KLSAGR': 'KLSAGR', 'SPESIS': 'SPESIS', 'KRAPAT': 'KRAPAT', 'AQDATE': 'AQDATE', 'PUDATE': 'PUDATE', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'SRS_ID': 'SRS_ID', 'GLOBALID': 'GLOBALID', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'type': 'type', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'FID_PURW_1': 'FID_PURW_1', 'ID_1': 'ID_1', 'Kabupaten1': 'Kabupaten1', 'kode_1': 'kode_1', 'Ibukota_1': 'Ibukota_1', 'Dsr_Huku_1': 'Dsr_Huku_1', 'Provinsi_1': 'Provinsi_1', 'Bupati_W_1': 'Bupati_W_1', 'Wakil_1': 'Wakil_1', 'Batas_Ut_1': 'Batas_Ut_1', 'Batas_Se_1': 'Batas_Se_1', 'Batas_Ba_1': 'Batas_Ba_1', 'Batas_Ti_1': 'Batas_Ti_1', 'Lmb_Geo_1': 'Lmb_Geo_1', });
lyr_PURWOREJOBNRR_1.set('fieldImages', {'FID_PURWOR': 'TextEdit', 'ID': 'TextEdit', 'Kabupaten_': 'TextEdit', 'kode': 'TextEdit', 'Ibukota': 'TextEdit', 'Dsr_Hukum': 'TextEdit', 'Provinsi': 'TextEdit', 'Bupati_Wal': 'TextEdit', 'Wakil': 'TextEdit', 'Batas_Utar': 'TextEdit', 'Batas_Sela': 'TextEdit', 'Batas_Bara': 'TextEdit', 'Batas_Timu': 'TextEdit', 'Lmb_Geo': 'TextEdit', 'REMARK': 'TextEdit', 'OBJECTID': 'TextEdit', 'KLSAGR': 'TextEdit', 'SPESIS': 'TextEdit', 'KRAPAT': 'TextEdit', 'AQDATE': 'DateTime', 'PUDATE': 'DateTime', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'SRS_ID': 'TextEdit', 'GLOBALID': 'TextEdit', 'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'name': 'TextEdit', 'type': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'FID_PURW_1': 'TextEdit', 'ID_1': 'TextEdit', 'Kabupaten1': 'TextEdit', 'kode_1': 'TextEdit', 'Ibukota_1': 'TextEdit', 'Dsr_Huku_1': 'TextEdit', 'Provinsi_1': 'TextEdit', 'Bupati_W_1': 'TextEdit', 'Wakil_1': 'TextEdit', 'Batas_Ut_1': 'TextEdit', 'Batas_Se_1': 'TextEdit', 'Batas_Ba_1': 'TextEdit', 'Batas_Ti_1': 'TextEdit', 'Lmb_Geo_1': 'TextEdit', });
lyr_PURWOREJOBNRR_1.set('fieldLabels', {'FID_PURWOR': 'no label', 'ID': 'no label', 'Kabupaten_': 'no label', 'kode': 'no label', 'Ibukota': 'no label', 'Dsr_Hukum': 'no label', 'Provinsi': 'no label', 'Bupati_Wal': 'no label', 'Wakil': 'no label', 'Batas_Utar': 'no label', 'Batas_Sela': 'no label', 'Batas_Bara': 'no label', 'Batas_Timu': 'no label', 'Lmb_Geo': 'no label', 'REMARK': 'no label', 'OBJECTID': 'no label', 'KLSAGR': 'no label', 'SPESIS': 'no label', 'KRAPAT': 'no label', 'AQDATE': 'no label', 'PUDATE': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'SRS_ID': 'no label', 'GLOBALID': 'no label', 'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'type': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'FID_PURW_1': 'no label', 'ID_1': 'no label', 'Kabupaten1': 'no label', 'kode_1': 'no label', 'Ibukota_1': 'no label', 'Dsr_Huku_1': 'no label', 'Provinsi_1': 'no label', 'Bupati_W_1': 'no label', 'Wakil_1': 'no label', 'Batas_Ut_1': 'no label', 'Batas_Se_1': 'no label', 'Batas_Ba_1': 'no label', 'Batas_Ti_1': 'no label', 'Lmb_Geo_1': 'no label', });
lyr_PURWOREJOBNRR_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});