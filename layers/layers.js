var wms_layers = [];


        var lyr_GoogleSatelite_0 = new ol.layer.Tile({
            'title': 'Google Satelite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_ESRIWorldImagery_1 = new ol.layer.Tile({
            'title': 'ESRI World Imagery',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Jalan_2 = new ol.format.GeoJSON();
var features_Jalan_2 = format_Jalan_2.readFeatures(json_Jalan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_2.addFeatures(features_Jalan_2);
var lyr_Jalan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_2, 
                style: style_Jalan_2,
                popuplayertitle: 'Jalan',
                interactive: false,
                title: '<img src="styles/legend/Jalan_2.png" /> Jalan'
            });
var format_BG_3 = new ol.format.GeoJSON();
var features_BG_3 = format_BG_3.readFeatures(json_BG_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BG_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BG_3.addFeatures(features_BG_3);
var lyr_BG_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BG_3, 
                style: style_BG_3,
                popuplayertitle: 'BG',
                interactive: false,
                title: '<img src="styles/legend/BG_3.png" /> BG'
            });
var format_BidangTanahLuas_4 = new ol.format.GeoJSON();
var features_BidangTanahLuas_4 = format_BidangTanahLuas_4.readFeatures(json_BidangTanahLuas_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BidangTanahLuas_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BidangTanahLuas_4.addFeatures(features_BidangTanahLuas_4);
var lyr_BidangTanahLuas_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BidangTanahLuas_4, 
                style: style_BidangTanahLuas_4,
                popuplayertitle: 'Bidang Tanah Luas',
                interactive: true,
                title: '<img src="styles/legend/BidangTanahLuas_4.png" /> Bidang Tanah Luas'
            });
var format_BidangTanahNIB_5 = new ol.format.GeoJSON();
var features_BidangTanahNIB_5 = format_BidangTanahNIB_5.readFeatures(json_BidangTanahNIB_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BidangTanahNIB_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BidangTanahNIB_5.addFeatures(features_BidangTanahNIB_5);
var lyr_BidangTanahNIB_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BidangTanahNIB_5, 
                style: style_BidangTanahNIB_5,
                popuplayertitle: 'Bidang Tanah NIB',
                interactive: true,
                title: '<img src="styles/legend/BidangTanahNIB_5.png" /> Bidang Tanah NIB'
            });
var format_BidangTanahTipeHak_6 = new ol.format.GeoJSON();
var features_BidangTanahTipeHak_6 = format_BidangTanahTipeHak_6.readFeatures(json_BidangTanahTipeHak_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BidangTanahTipeHak_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BidangTanahTipeHak_6.addFeatures(features_BidangTanahTipeHak_6);
var lyr_BidangTanahTipeHak_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BidangTanahTipeHak_6, 
                style: style_BidangTanahTipeHak_6,
                popuplayertitle: 'Bidang Tanah Tipe Hak',
                interactive: true,
                title: '<img src="styles/legend/BidangTanahTipeHak_6.png" /> Bidang Tanah Tipe Hak'
            });
var format_BatasDusun_7 = new ol.format.GeoJSON();
var features_BatasDusun_7 = format_BatasDusun_7.readFeatures(json_BatasDusun_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasDusun_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasDusun_7.addFeatures(features_BatasDusun_7);
var lyr_BatasDusun_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasDusun_7, 
                style: style_BatasDusun_7,
                popuplayertitle: 'Batas Dusun',
                interactive: true,
                title: '<img src="styles/legend/BatasDusun_7.png" /> Batas Dusun'
            });
var group_Kategori = new ol.layer.Group({
                                layers: [lyr_BidangTanahLuas_4,lyr_BidangTanahNIB_5,lyr_BidangTanahTipeHak_6,],
                                fold: 'open',
                                title: 'Kategori'});

lyr_GoogleSatelite_0.setVisible(true);lyr_ESRIWorldImagery_1.setVisible(true);lyr_Jalan_2.setVisible(true);lyr_BG_3.setVisible(true);lyr_BidangTanahLuas_4.setVisible(true);lyr_BidangTanahNIB_5.setVisible(true);lyr_BidangTanahTipeHak_6.setVisible(true);lyr_BatasDusun_7.setVisible(true);
var layersList = [lyr_GoogleSatelite_0,lyr_ESRIWorldImagery_1,lyr_Jalan_2,lyr_BG_3,group_Kategori,lyr_BatasDusun_7];
lyr_Jalan_2.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'access': 'access', 'surface': 'surface', 'import': 'import', 'highway': 'highway', });
lyr_BG_3.set('fieldAliases', {'fid': 'fid', });
lyr_BidangTanahLuas_4.set('fieldAliases', {'id': 'id', 'nib': 'nib', 'nomor': 'nomor', 'tipehak': 'tipehak', 'luas': 'luas', 'luashitung': 'luashitung', 'tahun': 'tahun', 'alatukur': 'alatukur', 'kodedesa': 'kodedesa', 'desa': 'desa', 'kecamatan': 'kecamatan', 'kabupaten': 'kabupaten', 'provinsi': 'provinsi', });
lyr_BidangTanahNIB_5.set('fieldAliases', {'id': 'id', 'nib': 'nib', 'nomor': 'nomor', 'tipehak': 'tipehak', 'luas': 'luas', 'luashitung': 'luashitung', 'tahun': 'tahun', 'alatukur': 'alatukur', 'kodedesa': 'kodedesa', 'desa': 'desa', 'kecamatan': 'kecamatan', 'kabupaten': 'kabupaten', 'provinsi': 'provinsi', });
lyr_BidangTanahTipeHak_6.set('fieldAliases', {'id': 'id', 'nib': 'nib', 'nomor': 'nomor', 'tipehak': 'tipehak', 'luas': 'luas', 'luashitung': 'luashitung', 'tahun': 'tahun', 'alatukur': 'alatukur', 'kodedesa': 'kodedesa', 'desa': 'desa', 'kecamatan': 'kecamatan', 'kabupaten': 'kabupaten', 'provinsi': 'provinsi', });
lyr_BatasDusun_7.set('fieldAliases', {'Name': 'Name', 'RT': 'RT', 'LUAS': 'LUAS', 'Dusun': 'Dusun', });
lyr_Jalan_2.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'access': '', 'surface': '', 'import': '', 'highway': '', });
lyr_BG_3.set('fieldImages', {'fid': '', });
lyr_BidangTanahLuas_4.set('fieldImages', {'id': 'TextEdit', 'nib': 'TextEdit', 'nomor': '', 'tipehak': 'TextEdit', 'luas': 'TextEdit', 'luashitung': '', 'tahun': '', 'alatukur': '', 'kodedesa': '', 'desa': 'TextEdit', 'kecamatan': '', 'kabupaten': '', 'provinsi': '', });
lyr_BidangTanahNIB_5.set('fieldImages', {'id': 'TextEdit', 'nib': 'TextEdit', 'nomor': '', 'tipehak': 'TextEdit', 'luas': 'TextEdit', 'luashitung': '', 'tahun': '', 'alatukur': '', 'kodedesa': '', 'desa': 'TextEdit', 'kecamatan': '', 'kabupaten': '', 'provinsi': '', });
lyr_BidangTanahTipeHak_6.set('fieldImages', {'id': 'TextEdit', 'nib': 'TextEdit', 'nomor': '', 'tipehak': 'TextEdit', 'luas': 'TextEdit', 'luashitung': '', 'tahun': '', 'alatukur': '', 'kodedesa': '', 'desa': 'TextEdit', 'kecamatan': '', 'kabupaten': '', 'provinsi': '', });
lyr_BatasDusun_7.set('fieldImages', {'Name': '', 'RT': '', 'LUAS': '', 'Dusun': '', });
lyr_Jalan_2.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'access': 'no label', 'surface': 'no label', 'import': 'no label', 'highway': 'no label', });
lyr_BG_3.set('fieldLabels', {'fid': 'no label', });
lyr_BidangTanahLuas_4.set('fieldLabels', {'id': 'hidden field', 'nib': 'inline label - visible with data', 'nomor': 'hidden field', 'tipehak': 'inline label - visible with data', 'luas': 'inline label - visible with data', 'luashitung': 'hidden field', 'tahun': 'hidden field', 'alatukur': 'hidden field', 'kodedesa': 'hidden field', 'desa': 'inline label - visible with data', 'kecamatan': 'hidden field', 'kabupaten': 'hidden field', 'provinsi': 'hidden field', });
lyr_BidangTanahNIB_5.set('fieldLabels', {'id': 'hidden field', 'nib': 'inline label - visible with data', 'nomor': 'hidden field', 'tipehak': 'inline label - visible with data', 'luas': 'inline label - visible with data', 'luashitung': 'hidden field', 'tahun': 'hidden field', 'alatukur': 'hidden field', 'kodedesa': 'hidden field', 'desa': 'inline label - visible with data', 'kecamatan': 'hidden field', 'kabupaten': 'hidden field', 'provinsi': 'hidden field', });
lyr_BidangTanahTipeHak_6.set('fieldLabels', {'id': 'hidden field', 'nib': 'inline label - visible with data', 'nomor': 'hidden field', 'tipehak': 'inline label - visible with data', 'luas': 'inline label - visible with data', 'luashitung': 'hidden field', 'tahun': 'hidden field', 'alatukur': 'hidden field', 'kodedesa': 'hidden field', 'desa': 'inline label - visible with data', 'kecamatan': 'hidden field', 'kabupaten': 'hidden field', 'provinsi': 'hidden field', });
lyr_BatasDusun_7.set('fieldLabels', {'Name': 'hidden field', 'RT': 'hidden field', 'LUAS': 'inline label - visible with data', 'Dusun': 'inline label - visible with data', });
lyr_BatasDusun_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});