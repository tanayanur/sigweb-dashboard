var wms_layers = [];


        var lyr_OpenTopoMap_0 = new ol.layer.Tile({
            'title': 'OpenTopoMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://opentopomap.org/about#datenstand">OpenTopoMap (CC-BY-SA)</a>',
                url: 'https://tile.opentopomap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OSMStandard_2 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_BatasAdministrasiSleman_3 = new ol.format.GeoJSON();
var features_BatasAdministrasiSleman_3 = format_BatasAdministrasiSleman_3.readFeatures(json_BatasAdministrasiSleman_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasAdministrasiSleman_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasAdministrasiSleman_3.addFeatures(features_BatasAdministrasiSleman_3);
var lyr_BatasAdministrasiSleman_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasAdministrasiSleman_3, 
                style: style_BatasAdministrasiSleman_3,
                popuplayertitle: 'Batas Administrasi Sleman',
                interactive: true,
    title: 'Batas Administrasi Sleman<br />\
    <img src="styles/legend/BatasAdministrasiSleman_3_0.png" /> Rendah<br />\
    <img src="styles/legend/BatasAdministrasiSleman_3_1.png" /> Sedang<br />\
    <img src="styles/legend/BatasAdministrasiSleman_3_2.png" /> Tinggi<br />' });
var format_LokasiKependudukan_4 = new ol.format.GeoJSON();
var features_LokasiKependudukan_4 = format_LokasiKependudukan_4.readFeatures(json_LokasiKependudukan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LokasiKependudukan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LokasiKependudukan_4.addFeatures(features_LokasiKependudukan_4);
var lyr_LokasiKependudukan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LokasiKependudukan_4, 
                style: style_LokasiKependudukan_4,
                popuplayertitle: 'Lokasi Kependudukan',
                interactive: true,
    title: 'Lokasi Kependudukan<br />\
    <img src="styles/legend/LokasiKependudukan_4_0.png" /> Kantor Pemerintahan<br />\
    <img src="styles/legend/LokasiKependudukan_4_1.png" /> Kantor Kependudukan<br />\
    <img src="styles/legend/LokasiKependudukan_4_2.png" /> Kantor Kapanewon<br />\
    <img src="styles/legend/LokasiKependudukan_4_3.png" /> Kantor Kalurahan<br />' });

lyr_OpenTopoMap_0.setVisible(true);lyr_GoogleSatellite_1.setVisible(true);lyr_OSMStandard_2.setVisible(true);lyr_BatasAdministrasiSleman_3.setVisible(true);lyr_LokasiKependudukan_4.setVisible(true);
var layersList = [lyr_OpenTopoMap_0,lyr_GoogleSatellite_1,lyr_OSMStandard_2,lyr_BatasAdministrasiSleman_3,lyr_LokasiKependudukan_4];
lyr_BatasAdministrasiSleman_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LUAS': 'LUAS', 'Kepadatan_': 'Kepadatan_', });
lyr_LokasiKependudukan_4.set('fieldAliases', {'id': 'id', 'nama_lokasi': 'nama_lokasi', 'jenis': 'jenis', 'UTM_E': 'UTM_E', 'UTM_N': 'UTM_N', 'zona': 'zona', });
lyr_BatasAdministrasiSleman_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'LUAS': 'TextEdit', 'Kepadatan_': 'TextEdit', });
lyr_LokasiKependudukan_4.set('fieldImages', {'id': 'Range', 'nama_lokasi': 'TextEdit', 'jenis': 'TextEdit', 'UTM_E': 'Range', 'UTM_N': 'Range', 'zona': 'TextEdit', });
lyr_BatasAdministrasiSleman_3.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - visible with data', 'FCODE': 'hidden field', 'REMARK': 'hidden field', 'METADATA': 'hidden field', 'SRS_ID': 'hidden field', 'KDBBPS': 'hidden field', 'KDCBPS': 'hidden field', 'KDCPUM': 'hidden field', 'KDEBPS': 'hidden field', 'KDEPUM': 'hidden field', 'KDPBPS': 'inline label - visible with data', 'KDPKAB': 'hidden field', 'KDPPUM': 'hidden field', 'LUASWH': 'hidden field', 'TIPADM': 'hidden field', 'WADMKC': 'inline label - visible with data', 'WADMKD': 'inline label - visible with data', 'WADMKK': 'inline label - visible with data', 'WADMPR': 'inline label - visible with data', 'WIADKC': 'hidden field', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'LUAS': 'inline label - visible with data', 'Kepadatan_': 'inline label - visible with data', });
lyr_LokasiKependudukan_4.set('fieldLabels', {'id': 'no label', 'nama_lokasi': 'inline label - visible with data', 'jenis': 'inline label - visible with data', 'UTM_E': 'inline label - visible with data', 'UTM_N': 'inline label - visible with data', 'zona': 'hidden field', });
lyr_LokasiKependudukan_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});