var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_PopulationDensityMapcopy_1 = new ol.format.GeoJSON();
var features_PopulationDensityMapcopy_1 = format_PopulationDensityMapcopy_1.readFeatures(json_PopulationDensityMapcopy_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PopulationDensityMapcopy_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PopulationDensityMapcopy_1.addFeatures(features_PopulationDensityMapcopy_1);
var lyr_PopulationDensityMapcopy_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PopulationDensityMapcopy_1, 
                style: style_PopulationDensityMapcopy_1,
                popuplayertitle: 'Population Density Map copy',
                interactive: false,
    title: 'Population Density Map copy<br />\
    <img src="styles/legend/PopulationDensityMapcopy_1_0.png" /> National Park<br />\
    <img src="styles/legend/PopulationDensityMapcopy_1_1.png" /> Population Area<br />' });
var format_PopulationDensityMap_2 = new ol.format.GeoJSON();
var features_PopulationDensityMap_2 = format_PopulationDensityMap_2.readFeatures(json_PopulationDensityMap_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PopulationDensityMap_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PopulationDensityMap_2.addFeatures(features_PopulationDensityMap_2);
var lyr_PopulationDensityMap_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PopulationDensityMap_2, 
                style: style_PopulationDensityMap_2,
                popuplayertitle: 'Population Density Map',
                interactive: true,
    title: 'Population Density Map<br />\
    <img src="styles/legend/PopulationDensityMap_2_0.png" /> 0 - 37<br />\
    <img src="styles/legend/PopulationDensityMap_2_1.png" /> 37 - 105<br />\
    <img src="styles/legend/PopulationDensityMap_2_2.png" /> 105 - 172<br />\
    <img src="styles/legend/PopulationDensityMap_2_3.png" /> 172 - 235<br />' });
var format_Distribution1dot100population_3 = new ol.format.GeoJSON();
var features_Distribution1dot100population_3 = format_Distribution1dot100population_3.readFeatures(json_Distribution1dot100population_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Distribution1dot100population_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Distribution1dot100population_3.addFeatures(features_Distribution1dot100population_3);
var lyr_Distribution1dot100population_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Distribution1dot100population_3, 
                style: style_Distribution1dot100population_3,
                popuplayertitle: 'Distribution: 1dot=100population',
                interactive: false,
                title: '<img src="styles/legend/Distribution1dot100population_3.png" /> Distribution: 1dot=100population'
            });
var format_Population_4 = new ol.format.GeoJSON();
var features_Population_4 = format_Population_4.readFeatures(json_Population_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Population_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Population_4.addFeatures(features_Population_4);
var lyr_Population_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Population_4, 
                style: style_Population_4,
                popuplayertitle: 'Population',
                interactive: false,
                title: '<img src="styles/legend/Population_4.png" /> Population'
            });
var format_Wardboundary_5 = new ol.format.GeoJSON();
var features_Wardboundary_5 = format_Wardboundary_5.readFeatures(json_Wardboundary_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Wardboundary_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Wardboundary_5.addFeatures(features_Wardboundary_5);
var lyr_Wardboundary_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Wardboundary_5, 
                style: style_Wardboundary_5,
                popuplayertitle: 'Ward boundary',
                interactive: true,
                title: '<img src="styles/legend/Wardboundary_5.png" /> Ward boundary'
            });
var format_MunicipalBoundary_6 = new ol.format.GeoJSON();
var features_MunicipalBoundary_6 = format_MunicipalBoundary_6.readFeatures(json_MunicipalBoundary_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MunicipalBoundary_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MunicipalBoundary_6.addFeatures(features_MunicipalBoundary_6);
var lyr_MunicipalBoundary_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MunicipalBoundary_6, 
                style: style_MunicipalBoundary_6,
                popuplayertitle: 'Municipal Boundary',
                interactive: false,
                title: '<img src="styles/legend/MunicipalBoundary_6.png" /> Municipal Boundary'
            });

lyr_OSMStandard_0.setVisible(true);lyr_PopulationDensityMapcopy_1.setVisible(true);lyr_PopulationDensityMap_2.setVisible(true);lyr_Distribution1dot100population_3.setVisible(true);lyr_Population_4.setVisible(true);lyr_Wardboundary_5.setVisible(true);lyr_MunicipalBoundary_6.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_PopulationDensityMapcopy_1,lyr_PopulationDensityMap_2,lyr_Distribution1dot100population_3,lyr_Population_4,lyr_Wardboundary_5,lyr_MunicipalBoundary_6];
lyr_PopulationDensityMapcopy_1.set('fieldAliases', {'Province': 'Province', 'DCODE': 'DCODE', 'DISTRICT': 'DISTRICT', 'DAN': 'DAN', 'DAS': 'DAS', 'GaPa_NaPa': 'GaPa_NaPa', 'Type_GN': 'Type_GN', 'GN_CODE': 'GN_CODE', 'NEW_WARD_N': 'NEW_WARD_N', 'DDGNWW': 'DDGNWW', 'CENTER': 'CENTER', 'STATE_CODE': 'STATE_CODE', 'DDGN': 'DDGN', 'Area_SQKM': 'Area_SQKM', 'Shape_Area': 'Shape_Area', 'Sex_Ratio': 'Sex_Ratio', 'Literacy': 'Literacy', 'Mar_A_M': 'Mar_A_M', 'Mar_A_F': 'Mar_A_F', 'Male': 'Male', 'Female': 'Female', 'Total': 'Total', 'Density': 'Density', 'category': 'category', });
lyr_PopulationDensityMap_2.set('fieldAliases', {'Province': 'Province', 'DCODE': 'DCODE', 'DISTRICT': 'DISTRICT', 'DAN': 'DAN', 'DAS': 'DAS', 'GaPa_NaPa': 'GaPa_NaPa', 'Type_GN': 'Type_GN', 'GN_CODE': 'GN_CODE', 'NEW_WARD_N': 'NEW_WARD_N', 'DDGNWW': 'DDGNWW', 'CENTER': 'CENTER', 'STATE_CODE': 'STATE_CODE', 'DDGN': 'DDGN', 'Area_SQKM': 'Area_SQKM', 'Shape_Area': 'Shape_Area', 'Sex_Ratio': 'Sex_Ratio', 'Literacy': 'Literacy', 'Mar_A_M': 'Mar_A_M', 'Mar_A_F': 'Mar_A_F', 'Male': 'Male', 'Female': 'Female', 'Total': 'Total', 'Density': 'Density', 'category': 'category', });
lyr_Distribution1dot100population_3.set('fieldAliases', {'rand_point': 'rand_point', 'Province': 'Province', 'DCODE': 'DCODE', 'DISTRICT': 'DISTRICT', 'DAN': 'DAN', 'DAS': 'DAS', 'GaPa_NaPa': 'GaPa_NaPa', 'Type_GN': 'Type_GN', 'GN_CODE': 'GN_CODE', 'NEW_WARD_N': 'NEW_WARD_N', 'DDGNWW': 'DDGNWW', 'CENTER': 'CENTER', 'STATE_CODE': 'STATE_CODE', 'DDGN': 'DDGN', 'Area_SQKM': 'Area_SQKM', 'Shape_Area': 'Shape_Area', 'Sex_Ratio': 'Sex_Ratio', 'Literacy': 'Literacy', 'Mar_A_M': 'Mar_A_M', 'Mar_A_F': 'Mar_A_F', 'Male': 'Male', 'Female': 'Female', 'Total': 'Total', 'Density': 'Density', 'category': 'category', });
lyr_Population_4.set('fieldAliases', {'Province': 'Province', 'DCODE': 'DCODE', 'DISTRICT': 'DISTRICT', 'DAN': 'DAN', 'DAS': 'DAS', 'GaPa_NaPa': 'GaPa_NaPa', 'Type_GN': 'Type_GN', 'GN_CODE': 'GN_CODE', 'NEW_WARD_N': 'NEW_WARD_N', 'DDGNWW': 'DDGNWW', 'CENTER': 'CENTER', 'STATE_CODE': 'STATE_CODE', 'DDGN': 'DDGN', 'Area_SQKM': 'Area_SQKM', 'Shape_Area': 'Shape_Area', 'Sex_Ratio': 'Sex_Ratio', 'Literacy': 'Literacy', 'Mar_A_M': 'Mar_A_M', 'Mar_A_F': 'Mar_A_F', 'Male': 'Male', 'Female': 'Female', 'Total': 'Total', 'Density': 'Density', 'category': 'category', });
lyr_Wardboundary_5.set('fieldAliases', {'Province': 'Province', 'DCODE': 'DCODE', 'DISTRICT': 'DISTRICT', 'DAN': 'DAN', 'DAS': 'DAS', 'GaPa_NaPa': 'GaPa_NaPa', 'Type_GN': 'Type_GN', 'GN_CODE': 'GN_CODE', 'NEW_WARD_N': 'NEW_WARD_N', 'DDGNWW': 'DDGNWW', 'CENTER': 'CENTER', 'STATE_CODE': 'STATE_CODE', 'DDGN': 'DDGN', 'Area_SQKM': 'Area_SQKM', 'Shape_Area': 'Shape_Area', 'ELEele1': 'ELEele1', });
lyr_MunicipalBoundary_6.set('fieldAliases', {'STATE_CODE': 'STATE_CODE', 'DISTRICT': 'DISTRICT', 'GaPa_NaPa': 'GaPa_NaPa', 'Type_GN': 'Type_GN', 'Province': 'Province', 'GapaNapaNe': 'GapaNapaNe', 'Municipal': 'Municipal', });
lyr_PopulationDensityMapcopy_1.set('fieldImages', {'Province': 'TextEdit', 'DCODE': 'TextEdit', 'DISTRICT': 'TextEdit', 'DAN': 'TextEdit', 'DAS': 'TextEdit', 'GaPa_NaPa': 'TextEdit', 'Type_GN': 'TextEdit', 'GN_CODE': 'TextEdit', 'NEW_WARD_N': 'TextEdit', 'DDGNWW': 'TextEdit', 'CENTER': 'TextEdit', 'STATE_CODE': 'TextEdit', 'DDGN': 'TextEdit', 'Area_SQKM': 'TextEdit', 'Shape_Area': 'TextEdit', 'Sex_Ratio': 'TextEdit', 'Literacy': 'TextEdit', 'Mar_A_M': 'TextEdit', 'Mar_A_F': 'TextEdit', 'Male': 'TextEdit', 'Female': 'TextEdit', 'Total': 'TextEdit', 'Density': 'TextEdit', 'category': 'TextEdit', });
lyr_PopulationDensityMap_2.set('fieldImages', {'Province': 'TextEdit', 'DCODE': 'TextEdit', 'DISTRICT': 'TextEdit', 'DAN': 'TextEdit', 'DAS': 'TextEdit', 'GaPa_NaPa': 'TextEdit', 'Type_GN': 'TextEdit', 'GN_CODE': 'TextEdit', 'NEW_WARD_N': 'TextEdit', 'DDGNWW': 'TextEdit', 'CENTER': 'TextEdit', 'STATE_CODE': 'TextEdit', 'DDGN': 'TextEdit', 'Area_SQKM': 'TextEdit', 'Shape_Area': 'TextEdit', 'Sex_Ratio': 'TextEdit', 'Literacy': 'TextEdit', 'Mar_A_M': 'TextEdit', 'Mar_A_F': 'TextEdit', 'Male': 'TextEdit', 'Female': 'TextEdit', 'Total': 'TextEdit', 'Density': 'TextEdit', 'category': 'TextEdit', });
lyr_Distribution1dot100population_3.set('fieldImages', {'rand_point': 'TextEdit', 'Province': 'TextEdit', 'DCODE': 'TextEdit', 'DISTRICT': 'TextEdit', 'DAN': 'TextEdit', 'DAS': 'TextEdit', 'GaPa_NaPa': 'TextEdit', 'Type_GN': 'TextEdit', 'GN_CODE': 'TextEdit', 'NEW_WARD_N': 'TextEdit', 'DDGNWW': 'TextEdit', 'CENTER': 'TextEdit', 'STATE_CODE': 'TextEdit', 'DDGN': 'TextEdit', 'Area_SQKM': 'TextEdit', 'Shape_Area': 'TextEdit', 'Sex_Ratio': 'TextEdit', 'Literacy': 'TextEdit', 'Mar_A_M': 'TextEdit', 'Mar_A_F': 'TextEdit', 'Male': 'TextEdit', 'Female': 'TextEdit', 'Total': 'TextEdit', 'Density': 'TextEdit', 'category': 'TextEdit', });
lyr_Population_4.set('fieldImages', {'Province': 'TextEdit', 'DCODE': 'TextEdit', 'DISTRICT': 'TextEdit', 'DAN': 'TextEdit', 'DAS': 'TextEdit', 'GaPa_NaPa': 'TextEdit', 'Type_GN': 'TextEdit', 'GN_CODE': 'TextEdit', 'NEW_WARD_N': 'TextEdit', 'DDGNWW': 'TextEdit', 'CENTER': 'TextEdit', 'STATE_CODE': 'TextEdit', 'DDGN': 'TextEdit', 'Area_SQKM': 'TextEdit', 'Shape_Area': 'TextEdit', 'Sex_Ratio': 'TextEdit', 'Literacy': 'TextEdit', 'Mar_A_M': 'TextEdit', 'Mar_A_F': 'TextEdit', 'Male': 'TextEdit', 'Female': 'TextEdit', 'Total': 'TextEdit', 'Density': 'TextEdit', 'category': 'TextEdit', });
lyr_Wardboundary_5.set('fieldImages', {'Province': 'TextEdit', 'DCODE': 'TextEdit', 'DISTRICT': 'TextEdit', 'DAN': 'TextEdit', 'DAS': 'TextEdit', 'GaPa_NaPa': 'TextEdit', 'Type_GN': 'TextEdit', 'GN_CODE': 'TextEdit', 'NEW_WARD_N': 'TextEdit', 'DDGNWW': 'TextEdit', 'CENTER': 'TextEdit', 'STATE_CODE': 'TextEdit', 'DDGN': 'TextEdit', 'Area_SQKM': 'TextEdit', 'Shape_Area': 'TextEdit', 'ELEele1': 'TextEdit', });
lyr_MunicipalBoundary_6.set('fieldImages', {'STATE_CODE': 'TextEdit', 'DISTRICT': 'TextEdit', 'GaPa_NaPa': 'TextEdit', 'Type_GN': 'TextEdit', 'Province': 'TextEdit', 'GapaNapaNe': 'TextEdit', 'Municipal': 'TextEdit', });
lyr_PopulationDensityMapcopy_1.set('fieldLabels', {'Province': 'no label', 'DCODE': 'no label', 'DISTRICT': 'no label', 'DAN': 'no label', 'DAS': 'no label', 'GaPa_NaPa': 'no label', 'Type_GN': 'no label', 'GN_CODE': 'no label', 'NEW_WARD_N': 'no label', 'DDGNWW': 'no label', 'CENTER': 'no label', 'STATE_CODE': 'no label', 'DDGN': 'no label', 'Area_SQKM': 'no label', 'Shape_Area': 'no label', 'Sex_Ratio': 'no label', 'Literacy': 'no label', 'Mar_A_M': 'no label', 'Mar_A_F': 'no label', 'Male': 'no label', 'Female': 'no label', 'Total': 'no label', 'Density': 'no label', 'category': 'no label', });
lyr_PopulationDensityMap_2.set('fieldLabels', {'Province': 'no label', 'DCODE': 'no label', 'DISTRICT': 'no label', 'DAN': 'no label', 'DAS': 'no label', 'GaPa_NaPa': 'no label', 'Type_GN': 'no label', 'GN_CODE': 'no label', 'NEW_WARD_N': 'no label', 'DDGNWW': 'no label', 'CENTER': 'no label', 'STATE_CODE': 'no label', 'DDGN': 'no label', 'Area_SQKM': 'no label', 'Shape_Area': 'no label', 'Sex_Ratio': 'no label', 'Literacy': 'no label', 'Mar_A_M': 'no label', 'Mar_A_F': 'no label', 'Male': 'no label', 'Female': 'no label', 'Total': 'no label', 'Density': 'no label', 'category': 'no label', });
lyr_Distribution1dot100population_3.set('fieldLabels', {'rand_point': 'no label', 'Province': 'no label', 'DCODE': 'no label', 'DISTRICT': 'no label', 'DAN': 'no label', 'DAS': 'no label', 'GaPa_NaPa': 'no label', 'Type_GN': 'no label', 'GN_CODE': 'no label', 'NEW_WARD_N': 'no label', 'DDGNWW': 'no label', 'CENTER': 'no label', 'STATE_CODE': 'no label', 'DDGN': 'no label', 'Area_SQKM': 'no label', 'Shape_Area': 'no label', 'Sex_Ratio': 'no label', 'Literacy': 'no label', 'Mar_A_M': 'no label', 'Mar_A_F': 'no label', 'Male': 'no label', 'Female': 'no label', 'Total': 'no label', 'Density': 'no label', 'category': 'no label', });
lyr_Population_4.set('fieldLabels', {'Province': 'no label', 'DCODE': 'no label', 'DISTRICT': 'no label', 'DAN': 'no label', 'DAS': 'no label', 'GaPa_NaPa': 'no label', 'Type_GN': 'no label', 'GN_CODE': 'no label', 'NEW_WARD_N': 'no label', 'DDGNWW': 'no label', 'CENTER': 'no label', 'STATE_CODE': 'no label', 'DDGN': 'no label', 'Area_SQKM': 'no label', 'Shape_Area': 'no label', 'Sex_Ratio': 'no label', 'Literacy': 'no label', 'Mar_A_M': 'no label', 'Mar_A_F': 'no label', 'Male': 'no label', 'Female': 'no label', 'Total': 'no label', 'Density': 'no label', 'category': 'no label', });
lyr_Wardboundary_5.set('fieldLabels', {'Province': 'no label', 'DCODE': 'no label', 'DISTRICT': 'no label', 'DAN': 'no label', 'DAS': 'no label', 'GaPa_NaPa': 'no label', 'Type_GN': 'no label', 'GN_CODE': 'no label', 'NEW_WARD_N': 'no label', 'DDGNWW': 'no label', 'CENTER': 'no label', 'STATE_CODE': 'no label', 'DDGN': 'no label', 'Area_SQKM': 'no label', 'Shape_Area': 'no label', 'ELEele1': 'no label', });
lyr_MunicipalBoundary_6.set('fieldLabels', {'STATE_CODE': 'no label', 'DISTRICT': 'no label', 'GaPa_NaPa': 'no label', 'Type_GN': 'no label', 'Province': 'no label', 'GapaNapaNe': 'no label', 'Municipal': 'no label', });
lyr_MunicipalBoundary_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});