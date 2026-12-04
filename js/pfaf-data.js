/* Plants For A Future: about 8,800 useful plants, from pfaf.org (CC BY 4.0), one per line:
   botanical|common|layer|height|spread|flower from|to|harvest from|to|foliage|edibility */
const PFAF_DATA = `
Abelia triflora|Indian Abelia|s|3.5|3|6|6|||d|
Abelmoschus esculentus|Okra|h|1||7|9||||4
Abelmoschus manihot|Aibika|h|3|2|7|9||||4
Abelmoschus moschatus|Musk Mallow|h|2|1|7|9|8|10||2
Abies alba|Silver Fir|c|45|15|4|5|||e|2
Abies amabilis|Red Fir|c|30|5|||||e|1
Abies balsamea|Balsam Fir|c|15|5|5|5|||e|3
Abies cephalonica|Grecian Fir|c|36|10|||||e|
Abies concolor|Colorado Fir|c|45|8|4|4|||e|1
Abies delavayi||c|25|6|5|5|||e|
Abies firma|Momi Fir|c|30||4|5|10|11|e|1
Abies fraseri|She Balsam|c|15||5|5|||e|1
Abies grandis|Grand Fir|c|75|8|||||e|2
Abies homolepis|Nikko Fir|c|36|6|5|6|||e|
Abies lasiocarpa|Subalpine Fir|c|25|4|||9|9|e|2
Abies magnifica|Californian Red Fir|c|60||||||e|
Abies mariesii||c|20|10|||||e|
Abies nordmanniana|Caucasian Fir|c|50|5|||||e|
Abies pindrow|West Himalayan Fir|c|30||||||e|
Abies procera|Noble Fir|c|60|5|||||e|
Abies recurvata||c|35||||||e|
Abies religiosa|Sacred Fir|c|40||||||e|
Abies sachalinensis|Sakhalin Fir|c|30||||||e|
Abies sibirica|Siberian Fir|c|30||5|5|||e|
Abies spectabilis|Himalayan Fir|c|30||||||e|
Abies squamata|Flaky Fir|c|30||||||e|
Abies veitchii|Veitch Fir|c|25||6|6|||e|
Abies veitchii sikokiana||c|30||6|6|||e|
Abobra tenuifolia|Cranberry Gourd|l|3.5||7|8|9|10||1
Abroma augusta|Cotton Abroma. Perennial Indian Hemp.|s|3|2||||||
Abronia fragrans|Snowball Sand Verbena|h|0.6|0.8|6|8||||2
Abronia latifolia|Sand Verbena|h|0.1|0.5|6|8||||2
Abronia turbinata|Transmontane Sand Verbena|h|0.1|0.5|7|9||||
Abronia villosa|Desert Sand Verbena|h|0.1|0.5|7|9||||
Abutilon megapotamicum|Trailing Abutilon|s|2|2|4|9|||e|4
Abutilon ochsenii||s|4|3|5|6|||d|3
Abutilon pictum|Abutilon|s|5|2|4|9|||e|3
Abutilon purpurascens||s|2.4||7|8|||e|2
Abutilon species||s|3|2|4|9|||e|3
Abutilon theophrasti|China Jute|h|1||7|8||||3
Abutilon vitifolium||s|8|5|5|7|||e|3
Abutilon x hybridum|Chinese Lantern|s|3|3|5|6|||e|3
Abutilon x milleri|Trailing Abutilon|s|3|2|4|9|||e|3
Abutilon x suntense||s|8|5|5|6|||e|3
Acacia aneura|Mulga Acacia|c|15||3|7|||e|3
Acacia angustissima|Prairie acacia. Timbre. Fernleaf Acacia|u|5|3|||||e|2
Acacia auriculiformis|Ear-Pod Wattle|c|25|5|||||e|1
Acacia catechu|Cutch tree|c|15|10|||||d|1
Acacia colei|Cole's wattle|s|4|3||||||3
Acacia concinna|Shikakai|c|10|10|||||e|2
Acacia coriacea|Wiry Wattle|u|5||||||e|3
Acacia cowleana|Hall’s Creek wattle|u|5|5|||||e|3
Acacia cultriformis|Knife-Leaf Wattle|s|4||2|5|||e|2
Acacia dealbata|Mimosa|c|25|8|1|2|||e|2
Acacia decurrens|Green Wattle|c|12||4|4|||e|2
Acacia farnesiana|Sweet Acacia|s|9||2|3|||d|2
Acacia holosericea|Strap wattle|s|3|3||||||1
Acacia koa|Koa Acacia|c|20|15|||||e|
Acacia koaia|Koai'a|u|5|5|||||e|
Acacia leucophloea|Kuteera-Gum|c|25|25|||||d|2
Acacia longifolia|Sydney Golden Wattle|u|9|6|3|3|||e|3
Acacia mearnsii|Black Wattle|c|10|8|||||e|1
Acacia melanoxylon|Blackwood|c|30||4|4|||e|2
Acacia mucronata|Narrow-Leaf Wattle|u|9|5|3|3|||e|2
Acacia murrayana|Murray’s wattle|u|5|5|||||e|3
Acacia paradoxa|Kangaroo Thorn|s|5||2|5|||e|1
Acacia podalyriifolia|Queensland Silver Wattle|u|3|3|1|5|||e|1
Acacia pycnantha|Golden Wattle|u|8||3|5|||e|2
Acacia retinodes|Swamp Wattle|u|6||2|8|||e|2
Acacia saligna|Blue-Leaved Wattle|s|6|6|2|5|||e|1
Acacia sophorae|Coastal Wattle|s|||2|5|||e|2
Acacia verticillata|Prickly Moses|s|6||2|5|||e|1
Acacia victoriae|Bramble wattle. Gundabluey|s|10|10|||||e|4
Acaenia anserinifolia|Pirri-Pirri Bur|h|0.1|1|6|7|||e|1
Acalypha australis|Asian copperleaf|h|0.5||7|11||||
Acanthocereus tetragonus|Pitahaya. Barbed-wire cactus.|u|5|2|||||e|3
Acanthosicyos horridus|Naras. Butterpips|h|1|2||||||3
Acanthus mollis|Bear's Breeches|h|1.2|0.6|6|8||||
Acca sellowiana|Feijoa|s|3|3|7|7|10|1|e|4
Acer acuminatum||u|6||4|5|||d|1
Acer argutum||u|8||4|4|||d|2
Acer caesium||c|15||4|4|||d|
Acer campestre|Field Maple|c|15||5|6|||d|2
Acer carpinifolium|Hornbeam Maple|s|10|6|5|5|||d|2
Acer circinatum|Vine Maple|c|12|8|4|4|||d|2
Acer crataegifolium|Hawthorn-Leaved Maple|c|10|10|4|4|||d|
Acer distylum||c|15||6|6|||d|2
Acer ginnala|Amur Maple|c|10|8|5|5|||d|1
Acer glabrum|Rock Maple|u|9||4|4|9|9|d|2
Acer interius|Box Elder|c|20||4|4|||d|2
Acer macrophyllum|Oregon Maple|c|30|12|4|4|10|10|d|3
Acer mono|Maple|c|15||4|5|||d|2
Acer negundo|Box Elder|c|21|8|4|5|9|10|d|3
Acer oblongum||u|9||||||d|
Acer palmatum|Japanese Maple|u|8|6|5|6|||d|2
Acer pectinatum|Maple|c|10||4|5|||d|
Acer pensylvanicum|Moosewood|u|4.5||5|5|||d|
Acer platanoides|Norway Maple|c|21|15|4|5|||d|2
Acer pseudoplatanus|Sycamore|c|30|15|4|6|9|10|d|2
Acer rubrum|Red Maple|c|30||3|4|5|6|d|3
Acer saccharinum|Silver Maple|c|30|15|2|3|4|6|d|3
Acer saccharum|Sugar Maple|c|30|12|4|5|10|12|d|4
Acer saccharum grandidentatum|Big-Tooth Maple|c|12|8|4|5|9|9|d|4
Acer saccharum nigrum|Black Maple|c|25||4|4|10|10|d|4
Acer spicatum|Mountain Maple|c|10||5|5|||d|2
Acer sterculiaceum||u|6||||||d|
Acer tataricum|Tatarian Maple|u|9||5|6|9|9|d|2
Acer truncatum|Shantung Maple|u|8||4|4|8|9|d|1
Acer ukurunduense caudatum||c|20||5|5|||d|1
Achillea ageratum|Mace|h|0.6|0.6|7|9||||2
Achillea erba-rotta moschata|Musk Milfoil|h|0.2||6|6||||
Achillea millefolium|Yarrow|h|0.6|0.6|6|8||||3
Achillea ptarmica|Sneeze-Wort|h|0.6|0.6|6|10||||2
Achillea santolina||h|0.3|||||||
Achillea sibirica|Siberian Yarrow|h|0.5|0.5|7|9||||1
Achlys triphylla|Vanilla leaf|h|0.4||4|7||||
Achnatherum hymenoides|Indian Millet|h|0.6|0.3|5|7||||4
Achyranthes aspera|Devil's Horsewhip|h|0.9||7|9|10|10||2
Achyranthes bidentata|Niu Xi|h|0.8|0.4|8|9|9|10||2
Achyranthes faureri||h|0.9||8|9||||1
Achyranthes japonica|Japanese Chaff Flower|h|1||7|9||||
Acinos alpinus|Alpine Calamint|h|0.5|||||||1
Acinos arvensis|Basil Thyme|h|0.2|0.3|7|8||||2
Acinos rotundifolius||h|0.3|||||||1
Aciphylla colensoi|Wild Spaniard|h|0.9||||||e|2
Aciphylla squarrosa|Speargrass|h|2.5|1.5|6|7|||e|2
Acmella oleracea|Toothache plant|h|0.4|0.4||||||3
Aconitum balfourii||h||||||||
Aconitum carmichaelii|Japanese Aconite|h|1.5|0.3|8|9||||
Aconitum chasmanthum||h|0.5||9|9||||
Aconitum chinense||h|1.2||7|8||||
Aconitum columbianum|Columbian monkshood|h|0.2||7|8||||
Aconitum delphinifolium||h|0.2||6|8||||
Aconitum dienorrhizum||h||||||||
Aconitum ferox|Indian aconite|h|1||8|9||||
Aconitum fischeri|Fischer monkshood|h||||||||
Aconitum gammiei||h|0.6|||||||
Aconitum hemsleyanum||h|1.5|0.3|7|8||||
Aconitum heterophyllum||h|1.5||8|9||||1
Aconitum japonicum||h|1|0.3|8|10||||
Aconitum koreanum|Korean Monk's Hood|h|1.5|||||||1
Aconitum kusnezoffii|Bei Wu Tou|h|1.5||7|9||||
Aconitum lycoctonum|Wolfsbane|h|1|0.6|7|8||||1
Aconitum lycoctonum vulparia|Wolfbane|h|1|0.6|6|8||||1
Aconitum maximum|Kamchatka aconite|h|0.2||7|9||||
Aconitum mokchangense||h||||||||1
Aconitum multifidum||h|1|||||||1
Aconitum napellus|Aconite|h|1.5|0.3|7|8||||1
Aconitum orientale||h|1.5|0.3|7|8||||
Aconitum palmatum||h||||||||
Aconitum rotundifolium||h|0.5||7|8||||1
Aconitum septentrionale||h|||5|7||||1
Aconitum uncinatum|Wild Monkshood|h|1||7|8||||
Aconitum violaceum||h|||8|10||||1
Aconitum volubile||l|2|1|8|10||||1
Acorus calamus|Sweet Flag - Calamus|h|1|1|5|7||||3
Acorus gramineus|Grass-leaved Sweet Rush|h|0.3|0.2|6|7|||e|3
Acourtia microcephala|Sacapellote|h|1.4||7|8||||
Acrocarpus fraxinifolius|Pink Cedar|c|30|22|||||d|
Acrocomia aculeata|Coyoli Palm. Gru-Gru Palm|c|15|8|||||e|3
Acrotriche aggregata||s|1||||||e|1
Acrotriche depressa||s|||||||e|1
Acrotriche prostrata||s|||||||e|1
Acrotriche serrulata|Honeypots|s|0.3|0.5||||||2
Actaea pachypoda|White Baneberry|h|0.8|0.5|6|7||||
Actaea rubra|Red Baneberry|h|0.5|0.3|6|7||||
Actaea spicata|Herb Christopher|h|0.5|0.5|5|6||||
Actinea acaulis arizonica||h||||||||
Actinidia arguta|Tara Vine|l|15||6|7|10|10|d|5
Actinidia arguta cordifolia||l|7||4|5|10|12|d|4
Actinidia arguta rufa||l|7||||||d|4
Actinidia arisanensis||l|5||4|6|10|11|d|3
Actinidia asymmetrica||l|5||4|6|11|11|d|3
Actinidia callosa||l|9||6|7|10|11|d|3
Actinidia callosa formosana||l|7||5|6|10|11|d|3
Actinidia callosa henryi||l|7||5|6|10|11|d|3
Actinidia callosa indochinensis||l|7||4|5|10|11|d|3
Actinidia callosa pubescens||l|7||||||d|3
Actinidia chinensis|Kiwi|l|7.5||5|6|10|12|d|4
Actinidia coriacea||l|8||5|6|||e|3
Actinidia deliciosa|Kiwi Fruit|l|9||7|8|10|12|d|5
Actinidia eriantha||l|10||5|6|11|11|d|3
Actinidia fortunatii||l|10||5|6|11|11|d|3
Actinidia fulvicoma||l|10||5|6|11|11|d|3
Actinidia giraldii||l|10||5|6|11|11|d|3
Actinidia glabra||l|13.5||5|6|11|11|d|3
Actinidia hemsleyana||l|9||5|6|11|11|d|3
Actinidia henryi||l|15||5|6|11|11|d|3
Actinidia holotricha||l|5||5|6|||d|3
Actinidia hypoleuca||l|5||||||d|3
Actinidia kiusiana||l|5||||||d|3
Actinidia kolomikta|Kiwi|l|10||6|6|10|11|d|4
Actinidia kolomikta gagnepainii||l|7||6|6|10|11|d|3
Actinidia kwangsiensis||l|3||5|6|11|11|d|3
Actinidia lanceolata||l|20||5|6|11|11|d|3
Actinidia latifolia||l|7||5|6|10|11|d|3
Actinidia longicauda||l|7||||||d|3
Actinidia maloides||l|6||5|6|10|11|d|3
Actinidia melanandra|Red Kiwi|l|7||6|7|10|11|d|4
Actinidia melliana||l|9||5|6|||d|3
Actinidia petelotii||l|10||5|6|9|10|d|3
Actinidia pilosula||l|7||5|6|10|11|d|3
Actinidia polygama|Silver Vine|l|6||6|7|10|11|d|4
Actinidia polygama lecomtei||l|5||6|7|10|11|d|3
Actinidia purpurea|Purple hardy kiwi|l|10||6|6|11|11|d|4
Actinidia rubricaulis||l|10||5|6|10|11|d|3
Actinidia rubus||l|||6|6|||d|3
Actinidia rudis||l|10||5|6|9|10|d|3
Actinidia sabiifolia||l|5||5|6|||d|3
Actinidia strigosa||l|||||||d|3
Actinidia tetramera||l|13.5||5|6|10|10|d|3
Actinidia trichogyna||l|7||6|7|10|10|d|3
Actinidia valvata||l|12||6|6|||d|3
Actinidia venosa||l|9||6|7|10|10|d|3
Actinidia x fairchildii||l|10||||||d|4
Adansonia digitata|Baobab|c|20|15|||||d|3
Adenanthera pavonina|Red Sandalwood|c|18|10|||||d|3
Adenophora denticulata||h|0.5||7|7||||2
Adenophora divaricata||h|1||8|9||||2
Adenophora lamarkii||h|0.6|||||||2
Adenophora latifolia||h|0.5|0.5|7|7||||2
Adenophora liliifolia|Ladybells|h|0.5|0.5|8|8||||2
Adenophora nikoensis||h|0.3||8|9||||2
Adenophora remotiflora||h|1||7|8||||2
Adenophora stricta|Sha Shen|h|1|0.3|9|9||||2
Adenophora triphylla|Nan Sha Shen|h|1||9|9||||2
Adenophora verticillata||h|1||6|6||||2
Adenostoma fasciculatum|Greasewood|s|3||5|6|||e|
Adenostoma sparsifolium|Redshank|s|6||5|6|||e|1
Adesmia lotoides||h||||||||1
Adiantum capillus-veneris|Maidenhair Fern|h|0.3|0.3||||||2
Adiantum pedatum|Northern Maidenhair|h|0.5|0.5||||||
Adiantum venustum|Evergreen Maidenhair  Fern|h|0.3|0.3|||||e|
Adina rubella||s|1.8||||||d|
Adonis aestivalis|Pheasant's Eye|h|0.3||6|6||||
Adonis amurensis||h|0.3|0.3|2|3||||
Adonis vernalis|Pheasant's Eye|h|0.3|0.3|3|3||||
Aechmea magdalenae|Pingwing. Ixtle|h|2.5|2.5|||||e|3
Aegilops speltoides|Goatgrass|h|0.6||7|8|8|9||1
Aegilops triuncialis|Barbed goatgrass|h|0.3|||||||1
Aegle marmelos|Bael Tree|c|10|5|||||d|3
Aegopodium alpestre||h|0.5||6|7||||1
Aegopodium podagraria|Ground Elder|h|0.6|1|5|7||||3
Aesculus californica|Californian Buckeye|c|12|10|7|8|9|9|d|3
Aesculus chinensis|Chinese Horse Chestnut|c|25|10|7|7|9|9|d|3
Aesculus flava|Sweet Buckeye|c|20|8|5|6|9|9|d|4
Aesculus glabra|Ohio Buckeye|c|20||6|7|10|10|d|2
Aesculus hippocastanum|Horse Chestnut|c|30|15|5|5|9|9|d|3
Aesculus indica|Indian Horse Chestnut|c|30|12|6|7|10|10|d|3
Aesculus parviflora|Bottlebrush buckeye|s|4|4|8|8|10|11|d|2
Aesculus pavia|Red Buckeye|s|5|3|6|6|9|9|d|2
Aesculus spp|Horse chestnut|c|30|25|||||d|4
Aesculus turbinata|Japanese Horse Chestnut|c|20|12|6|6|9|9|d|2
Aesculus x carnea|Red Horse Chestnut|c|25||7|7|9|9|d|2
Aethusa cynapium|Fool's Parsley|h|1.2||7|8||||1
Afraegle paniculata|Nigerian Powder-Flask Fruit. African afraegle|c|12|10|||||e|2
Afzelia africana|African Mahogany|u|8|10|||||d|2
Afzelia xylocarpa|Makha Tree|c|20|12|||||d|2
Agalinis tenuifolia|Slenderleaf False Foxglove|h|0.6||7|8||||
Agapanthus africanus|African Lily|t|1|0.5|7|9|||e|
Agapanthus campanulatus||t|0.6|0.5|7|9|||e|
Agapanthus praecox minimus||t|0.9|0.6|7|9|||e|1
Agastache cana|Hoary Balm Of Gilead|h|0.8|0.3|7|8|||e|2
Agastache foeniculum|Anise Hyssop|h|0.9|0.4|7|7||||5
Agastache mexicana|Mexican Giant Hyssop|h|0.8|0.3|8|8||||3
Agastache neomexicana|New Mexico Giant Hyssop|h|1.2||8|8||||3
Agastache rugosa|Korean Mint|h|1|0.6|7|9|9|9||4
Agastache urticifolia|Giant Hyssop|h|1.2||8|8|9|9||3
Agathis dammara|Amboina Pine|c|50|15|||||e|
Agathis macrophylla|Dakua|c|30|8|||||e|
Agathis moorei|Pacific Kauri|c|25|7|||||e|1
Agathis robusta|Queensland Kauri|c|45||||||e|
Agave americana|Agave|h|7.5|2.5|||||e|3
Agave cantala agave|Agave|h|2|2|||||e|2
Agave chrysantha|Golden-flowered Agave|h|1|||||||2
Agave deserti|Desert Agave|h|0.4|||||||3
Agave fourcroydes|Henequen|h|1.8|1.8|||||e|
Agave lechuguilla|Ixtle|h|0.6|0.6|||||e|1
Agave murpheyi|Hohokam Agave|h|1|1|||||e|2
Agave palmeri|Palmer’s agave|h|1|||||||3
Agave parryi|Century Plant|h|0.5|1|||||e|3
Agave salmiana|Pulque Agave|h|2|2|||||e|3
Agave sisalana|Sisal|h|2|2|||||e|2
Agave tequilana|Blue Agave|h|2|2|||||e|4
Agave utahensis|Century Plant|h|2|||||||2
Agave utahensis discreta|Century Plant|h|4|2|||||e|3
Agave utahensis eborispina|Century Plant|h|4|2|||||e|3
Agave vivipara|Mescal Casero|h|1|1|||||e|3
Ageratina altissima|White Snakeroot|h|2||8|9||||
Ageratina aromatica||h|1.5|||||||1
Ageratina herbacea|Fragrant Snakeroot|h|2||8|10||||
Ageratina ligustrina||s|5||9|11|||e|
Ageratina occidentalis|Western Snakeroot|h|0.7||8|9||||
Ageratina rugosum||h||||||||
Ageratum conyzoides|Goatweed|h|1||7|9||||
Ageratum houstonianum|Ageratum|h|0.3|0.3|6|10||||
Agoseris aurantiaca|Mountain Dandelion|h|0.6||7|8||||3
Agoseris glauca|Mountain Dandelion|h|0.6||5|6||||3
Agoseris retrorsa|Spearleaf Agoseris|h|0.3|||||||3
Agrimonia eupatoria|Agrimony|h|0.6|0.5|6|8|8|9||2
Agrimonia parviflora|Harvestlice|h|2||6|8||||
Agrimonia pilosa|Hairy Agrimony|h|0.6||6|8|8|9||2
Agrimonia striata|Roadside agrimony|h||||||||
Agriophyllum squarrosum|Sand Rice|h|0.4||8|10|8|10||1
Agropyron elongatum|Tall Wheatgrass|h|1.8||||||e|
Agrostemma githago|Corncockle|h|0.9|0.2|6|8||||1
Agrostis capillaris|Browntop Bent Grass|h|0.4|0.1|||||e|
Agrostis perennans|Upland Bent|h|0.9|||||||1
Ailanthus altissima|Tree Of Heaven|c|25|15|7|8|||d|1
Aizoon canariense||h||||||||1
Ajuga australis|Australian Bugle|h|0.2||||||e|
Ajuga bracteosa|Bugle|h|0.2||||||e|
Ajuga chamaepitys|Ground Pine|h|0.2|0.2|5|9||||
Ajuga decumbens||h|0.1||4|6|||e|
Ajuga iva|Herb Ivy|h||||||||
Ajuga reptans|Bugle|h|0.3|0.6|5|7|||e|2
Akebia quinata|Akebia|l|12||4|5|9|10|d|4
Akebia trifoliata|Akebia|l|9||4|4|9|10|d|4
Akebia x pentaphylla|Five Leaved Akebia|l|9||4|4|9|10|d|4
Alangium chinense||u|8||6|7|||e|
Alangium platanifolium|Alangium|s|3|2|6|7|||d|1
Albizia julibrissin|Mimosa|c|12|10|7|8|||d|2
Albizia lebbeck|Siris Tree|c|15|15|||||d|1
Albizia lucidior|Potka siris tree|c|15|15|||||d|
Albizia procera|White Siris|c|25|25|||||d|1
Albuca amboensis|Slime Lily|t||||||||2
Albuca canadensis|Slime Lily|t|0.4|0.2|4|4||||1
Albuca major|Slime Lily|t|0.5|0.2|4|4||||1
Alcea rosea|Hollyhock|h|2.4|0.6|7|9||||3
Alchemilla alpina|Alpine Lady's Mantle|h|0.2|0.2|6|9||||2
Alchemilla mollis|Lady's-mantle|h|0.6|0.8|||||d|
Alchemilla xanthochlora|Lady's Mantle|h|0.3|0.3|6|9||||2
Alchornea castaneifolia|Iporuru|u|8|8|||||e|
Alchornea cordifolia|Christmas Bush|s|8|8|||||e|2
Aletris farinosa|Unicorn Root - Colic Root|h|0.6|0.2|5|8||||1
Aletris spicata||h|0.3||3|8||||1
Aleurites cordata|Japan Wood-Oil Tree|u|7||6|7|||e|
Aleurites fordii|Tung Tree|u|7||3|3|9|11|e|1
Aleurites moluccanus|Candle Nut|c|20|20|||||e|3
Alhagi mannifera|Manna Tree|s|1||7|7|||d|2
Alhagi maurorum|Camel Thorn|s|2||7|7|||d|2
Alisma canaliculatum||h|0.8||6|8||||1
Alisma gramineum|Ribbonleaf Water Plantain|h|0.5|||||||2
Alisma plantago-aquatica|Great Water Plantain|h|0.9|0.5|6|8||||1
Alisma triviale|Mud or Northern Water Plantain|h|0.6|||||||3
Alkanna tinctoria|Alkanet|h|0.2|0.3|6|6||||1
Allanblackia floribunda|Vegetable Tallow. Tallow tree|c|25|20|||||e|3
Allanblackia parviflora|Vegetable tallow tree|c|20|15|||||e|3
Allanblackia stuhlmannii|Mkani|c|35|35|||||e|3
Allenrolfea occidentalis|Picklebush|s|0.5|||||||3
Alliaria petiolata|Garlic Mustard|h|1|0.4|4|6|6|8||3
Allium acuminatum|Hooker's Onion|t|0.3|0.1|5|6||||3
Allium aflatunense|Persian Onion|t|1||5|7||||2
Allium akaka||t|0.2|0.1|7|8||||3
Allium altaicum||t|0.3||7|8||||3
Allium ampeloprasum|Wild Leek|t|1.8|0.1|7|8||||5
Allium ampeloprasum babingtonii|Babington's Leek|t|1.8|0.1|7|8||||3
Allium angulare||t||||||||3
Allium angulosum|Mouse Garlic|t|0.5||7|8|||e|3
Allium atropurpureum||t|1|||||||3
Allium bisceptrum|Aspen Onion|t|0.3||7|8||||3
Allium bodeanum||t|0.2|0.1||||||3
Allium bolanderi|Bolander's Onion|t|0.2||7|8||||3
Allium brevistylum|Shortstyle Onion|t|0.5||7|8||||3
Allium canadense|Canadian Garlic|t|0.5|0.2|5|6||||4
Allium canadense mobilense|Canadian Garlic|t|0.5|0.2|5|6||||5
Allium carinatum|Keeled Garlic|t|0.6||6|8||||3
Allium carolinianum||t|0.4|0.1|7|8||||3
Allium cepa|Onion|t|0.6||6|7|||e|5
Allium cepa aggregatum|Potato Onion|t|1.2|||||||4
Allium cepa ascalonicum|Shallot|t|0.3|||||||5
Allium cepa proliferum|Tree Onion|t|1.2|||||||5
Allium cernuum|Nodding Onion|t|0.5|0.3|6|7||||5
Allium chinense|Rakkyo|t|0.3||8|9|||e|4
Allium condensatum||t|0.6||7|9||||3
Allium cupanii||t|0.3||8|8||||3
Allium douglasii|Douglas' Onion|t|0.3|0.1|7|8||||3
Allium dregeanum|Wild Onion|t|0.6|0.2||||||3
Allium drummondii|Prairie Onion|t|0.3||4|6||||3
Allium fistulosum|Welsh Onion|t|0.6|0.2|7|7||||5
Allium flavum|Small Yellow Onion|t|0.5||6|7||||2
Allium galanthum||t|0.3||7|8||||3
Allium geyeri|Geyer's Onion|t|0.5||4|5||||3
Allium geyeri tenerum||t|0.3||6|8||||3
Allium giganteum|Giant Onion|t|2|0.2|5|5||||3
Allium hookeri||t|0.6|0.1|7|10||||3
Allium kunthii|Kunth's onion|t|0.4||7|9||||3
Allium kurrat|Egyptian Leek|h|1|||||||3
Allium ledebourianum||t|0.6||7|8||||3
Allium macleanii||t|1||6|7||||3
Allium macropetalum|Largeflower Wild Onion|t|0.3|||||||4
Allium macrostemon|No-Binu|t|0.6||6|7||||3
Allium moly|Golden Garlic|t|0.3|0.1|6|7||||4
Allium monanthum||t|0.1||5|6||||3
Allium mutabile|Wild Onion|t|0.5||7|7||||3
Allium neapolitanum|Daffodil Garlic|t|0.3|0.1|3|5||||5
Allium nevadense|Nevada Onion|t|0.2|||||||4
Allium nutans|Blue Chives|t|0.5||6|7||||3
Allium obliquum|Twistedleaf Garlic|t|0.6||6|6||||3
Allium oleraceum|Field Garlic|t|0.6|0.1|7|8||||3
Allium orientale||t|0.3|||||||3
Allium oschaninii||t|1||8|8||||3
Allium paradoxum|Few-Flowered Leek|t|0.3|0.1|4|5||||5
Allium pendulinum||t|0.3|||||||3
Allium platycaule|Broadstemmed Onion|t|0.1||5|6||||3
Allium porrum|Leek|t|0.9||7|8||||4
Allium przewalskianum||t|0.3||7|9||||3
Allium ramosum|Chinese Chives|t|0.5||7|9||||4
Allium roseum|Rosy Garlic|t|0.4||5|6||||3
Allium rubellum||t|0.6||6|6||||3
Allium ruhmerianum||t||||||||3
Allium sacculiferum||t|0.6||8|9||||3
Allium sativum|Garlic|t|0.6|0.2||||||5
Allium sativum ophioscorodon|Serpent Garlic|t|0.6|0.2|7|8||||5
Allium schoenoprasum|Chives|t|0.3|0.3|6|7||||5
Allium schoenoprasum sibiricum|Giant Chives|t|0.3|0.3|7|8||||5
Allium scorodoprasum|Rocambole|t|0.6|0.1|5|8||||4
Allium scorodoprasum rotundum||t|0.5|0.1|7|8||||4
Allium semenovii||t|0.3||6|7||||3
Allium senescens|German Garlic|t|0.5|0.2|6|7||||4
Allium sphaerocephalon|Round-Headed Leek|t|0.6|0.1|7|8||||3
Allium splendens|Miyama-Rakkyo|t|0.3||7|8||||3
Allium stellatum|Prairie Onion|t|0.8||7|7||||3
Allium stipitatum||t|1.5|0.2|7|8||||3
Allium stracheyi||t||||||||3
Allium suaveolens||t|0.5||7|8|||e|3
Allium subhirsutum||t|0.3||4|5||||4
Allium textile|Textile Onion|t|0.2||5|7||||3
Allium thunbergii||t|0.6||9|11||||3
Allium tricoccum|Wood Leek|t|0.3|0.2|6|7||||4
Allium triquetrum|Three-Cornered Leek|t|0.4||4|6||||5
Allium tuberosum|Garlic Chives|t|0.3|0.3|8|9||||5
Allium unifolium|One-Leaved Onion|t|0.6|0.1|6|7||||3
Allium ursinum|Wild Garlic|t|0.3|0.3|5|6||||5
Allium validum|Swamp Onion|t|0.6||7|8||||3
Allium victorialis|Alpine Leek|t|0.6||5|5||||4
Allium vineale|Crow Garlic|t|0.6|0.1|6|7||||3
Allium wallichii|Jimbur|t|0.6||8|9||||3
Allocasuarina littoralis|Black She Oak|u|8|8|||||e|1
Alnus acuminata|Alder|c|25|25|||||e|
Alnus cordata|Italian Alder|c|25|8|3|3|||d|
Alnus glutinosa|Alder|c|25|10|3|4|||d|
Alnus hirsuta||c|18||3|4|||d|
Alnus incana|Grey Alder|c|18|5|2|3|||d|1
Alnus japonica|Japanese Alder|c|22||2|3|||d|
Alnus jorullensis|Mexican alder|c|25|20|||||e|
Alnus maritima|Seaside Alder|u|9||9|10|||d|
Alnus maximowiczii||u|9||3|4|||d|
Alnus nepalensis|Nepalese Alder|c|22||9|10|||d|
Alnus nitida|West Himalayan Alder|c|30||9|9|||d|
Alnus rhombifolia|White Alder|c|12||3|3|||d|1
Alnus rubra|Red Alder|c|20||3|3|||d|2
Alnus rugosa|Speckled Alder|c|22||5|5|||d|
Alnus serrulata|Smooth Alder|s|4.5||||||d|
Alnus sinuata|Sitka Alder|s|4||4|6|||d|1
Alnus tenuifolia|Mountain Alder|u|9||3|3|||d|1
Alnus viridis crispa|American Green Alder|s|3|3|4|5|||d|1
Alocasia macrorrhizos|Giant Taro|h|3|3||||||3
Aloe arborescens|Candelabra Aloe|s|3|2|||||e|2
Aloe camperi|Aloe|s|0.8|0.8|||||e|
Aloe ferox|Cape Aloe|s|3|2|||||e|2
Aloe macrosiphon|Tanzanian Aloe|h|0.5|0.5|||||e|
Aloe maculata|Soap Aloe|h|0.6|||||||2
Aloe marlothii|Mountain Aloe|h|3|||||||2
Aloe perryi|Perry's Aloe|h|0.3|0.3|||||e|
Aloe vera|Aloe Vera|h|0.8|1|5|6|||e|1
Alopecurus aequalis|Shortawn Foxtail|h|0.3||5|6||||2
Aloysia citriodora|Lemon Verbena|s|3|3|8|8|||d|4
Aloysia gratissima|Whitebrush|s|3|||||||2
Aloysia wrightii|Oreganillo|s|3|||||||1
Alstroemeria aurea|Peruvian Lily|h|1|1|6|7||||1
Alstroemeria haemantha|Purple-spot parrot-lily|h|0.9||6|7||||3
Alstroemeria ligtu|Alstroemeria|h|0.6|1|7|7||||3
Alstroemeria pelegrina|Peruvian Lily|h|0.5|0.6|7|8||||2
Alstroemeria revoluta||h|0.6|||||||2
Alstroemeria spectabilis||h||||||||2
Alstroemeria versicolor||h|0.3|1||||||2
Alternanthera sissoo|Brazilian Spinach|g|0.4|0.4|||||e|4
Althaea cannabina|Palm-leaf marshmallow|h|1.8|1.5|7|9||||
Althaea officinalis|Marsh Mallow|h|1.2|0.8|7|9||||5
Alyssum alyssoides|Pale Madwort|h|0.2|||||||2
Amaranthus acanthochiton|Greenstripe Amaranth|h|0.5|||||||2
Amaranthus albus|Prostrate Pigweed|h|0.7||7|8|9|10||4
Amaranthus bidentata||h|0.9|||||||2
Amaranthus blitoides|Mat Amaranth|h|0.2|0.3|8|9|9|10||3
Amaranthus blitum|Slender Amaranth|h|1||8|8|9|9||4
Amaranthus campestris||h||||||||2
Amaranthus caudatus|Love Lies Bleeding|h|2|0.5|7|9|8|9||4
Amaranthus cruentus|Purple Amaranth|h|2||7|9|8|9||5
Amaranthus diacanthus||h||||||||2
Amaranthus dubius|Spleen Amaranth|h|1||7|9|8|10||2
Amaranthus fimbriatus|Fringed Amaranth|h|0.6|||||||5
Amaranthus frumentaceus||h||||||||2
Amaranthus graecizans|Spreading Pigweed|h|0.5|||||||2
Amaranthus hybridus|Rough Pigweed|h|2||7|9||||5
Amaranthus hypochondriacus|Prince's Feather|h|1.2|0.5|7|8|8|9||4
Amaranthus mangostanus||h|1.5||6|8|7|9||2
Amaranthus mitchellii|Boggabri Weed|h|0.5|||||||2
Amaranthus pallidiflorus||h|1|||||||2
Amaranthus palmeri|Careless Weed|h|0.9|||||||5
Amaranthus polygamus||h||||||||2
Amaranthus polystachyus||h||||||||2
Amaranthus powellii|Powell's Amaranth|h|1.5|||||||5
Amaranthus quitensis|Ataco|h|1|||||||2
Amaranthus retroflexus|Pigweed|h|0.9||7|9|8|10||5
Amaranthus spinosus|Spiny Amaranth|h|0.6|0.2|7|9|8|10||2
Amaranthus standleyanus|Indehiscent Pigweed|h|0.7|||||||2
Amaranthus tenuifolius||h||||||||2
Amaranthus thunbergii|Thunberg's Pigweed|h|0.5|||||||2
Amaranthus torreyi|Torrey's amaranthus|h|0.8|||||||4
Amaranthus tricolor|Chinese Spinach|h|1|0.5|6|8|7|9||3
Amaranthus viridis|Calalu|h|0.5||7|9|8|10||3
Amaranthus watsonii|Watson’s amaranth|h|0.8|||||||3
Ambrosia artemesiifolia|Roman Wormwood|h|0.9|0.2|8|10||||2
Ambrosia confertiflora|Slimleaf Bursage|h|1.5|||||||1
Ambrosia trifida|Giant Ragweed|h|2||8|10||||1
Amelanchier alnifolia|Saskatoon|s|4|3|5|5|6|7|d|5
Amelanchier alnifolia cusickii|Cusick's Serviceberry|s|3||||||d|4
Amelanchier alnifolia semiintegrifolia|Pacific Serviceberry|s|3||5|5|6|7|d|5
Amelanchier arborea|Downy Serviceberry|c|10|12|4|4|6|7|d|3
Amelanchier asiatica|Korean Juneberry|u|8|10|5|5|7|8|d|3
Amelanchier bartramiana|Oblongfruit serviceberry|s|3||4|5|||d|3
Amelanchier basalticola|Dwarf Service-berry|s|3|3|4|4|6|7|d|4
Amelanchier canadensis|Juneberry|s|6|3|4|4|7|7|d|4
Amelanchier confusa|Apple Serviceberry|s|5|3|5|5|6|7|d|5
Amelanchier humilis|Low serviceberry|s|1.8|3|4|4|6|7|d|3
Amelanchier huroensis||u|6||5|5|||d|3
Amelanchier interior|Pacific serviceberry|u|9||||||d|3
Amelanchier intermedia|June berry|s|6|4|4|4|6|7|d|3
Amelanchier laevis|Allegheny Shadberry|s|9|6|4|5|6|7|d|5
Amelanchier lamarckii|Apple Serviceberry|s|6|4|4|4|6|7|d|5
Amelanchier obovalis|Southern Juneberry|u|1.5|1.5|4|5|||d|3
Amelanchier ovalis|Snowy Mespilus|s|5||5|5|7|7|d|2
Amelanchier ovalis integrifolia||s|4||5|5|||d|2
Amelanchier pallida|Pale Serviceberry|s|4||||||d|3
Amelanchier parviflora||s|2||5|5|7|7|d|2
Amelanchier sanguinea|Roundleaf Serviceberry|s|3||4|4|||d|3
Amelanchier spicata||s|2||5|5|||d|3
Amelanchier stolonifera|Quebec Berry|s|1.5||5|5|7|7|d|5
Amelanchier utahensis|Utah Serviceberry|s|5||4|5|||d|4
Amelanchier weigandii||s|5||4|5|||d|3
Amelanchier x grandiflora|Apple Serviceberry|s|6|4|4|4|6|7|d|5
Amelasorbus jackii|Jack's amelasorbus|s|2||4|5|||d|2
Amianthium muscitoxicum|Fly Poison|t|1.2||5|7||||
Ammannia multiflora||h|0.3|||||||1
Ammi majus|Bishop's Weed|h|0.8|0.4|6|10||||1
Ammi visnaga|Visnaga. Khella. Bishop's Weed|h|0.8|0.4|7|9||||1
Ammophila arenaria|Marram Grass|h|1.2||7|8||||1
Ammophila breviligulata|Beach Grass|h|1.3|||||||
Amomyrtus luma|Luma|s|7.5||5|5|||e|3
Amorpha canescens|Lead Plant|s|1.2|1.5|7|9|||d|2
Amorpha fruticosa|False Indigo|s|4.5||7|7|||d|1
Amorpha nana|Dwarf Indigobush|s|0.6||7|8|||d|
Amorphophallus konjac|Devil's Tongue|h|1.3|1.3|||||e|4
Amorphophallus paeoniifolius|Elephant Yam|h|0.8|||||||4
Amorphophallus rivieri|Devil's Tongue|h|0.8|0.6||||||2
Ampelodesmos mauritanicus|Mauritanian grass|h|3|1||||||
Ampelopsis arborea|Pepper Vine|l|10||7|8|||e|2
Ampelopsis brevipedunculata|Porcelain Berry|l|20||7|8|10|11|d|2
Ampelopsis humulifolia||l|6||7|8|10|10|d|2
Ampelopsis japonica||l|10||7|8|||d|
Amphicarpaea bracteata|Hog Peanut|l|1.5||8|9|9|10||5
Amphicarpaea edgeworthii||h|1.5|||||||4
Amphicarpaea pitcheri|Hog Peanut|h|1.5|||||||5
Amphiscirpus nevadensis|Nevada Bulrush|h|0.5|||||||2
Amsinckia lycopsoides|Tarweed Fiddleneck|h|0.6||7|9||||1
Amsinckia menziesii|Small-flowered fiddleneck|h|0.8|||||||1
Amsinckia menziesii var. intermedia|Common Fiddleneck|h|1|||||||1
Amsinckia tesselata|Bristly Fiddleneck|h|0.6||7|9||||1
Amyema pendulum|Drooping Mistletoe|s||||||||1
Anabasis aphylla||h|0.3||8|9||||
Anacamptis pyramidalis|Pyramidal Orchid|h|0.3||4|6||||2
Anacardium occidentale|Cashew|c|12|20|||||e|5
Anacolosa frutescens|Galo Nut|c|15|15|||||e|4
Anacyclus pyrethrum|Mount Atlas Daisy|h|0.3|0.3||||||
Anagallis arvensis|Scarlet Pimpernel|h|0.1|0.4|6|8||||2
Ananas comosus|Pineapple|h|1|1|||||e|5
Anaphalis margaritacea|Pearly Everlasting|h|0.9|1|8|8||||1
Anchusa azurea|Anchusa|h|1.5|0.6|6|8||||2
Anchusa officinalis|Alkanet|h|0.6||6|10||||2
Ancylobotrys petersiana|Mbohoya|l|6|6|||||e|4
Andira coriacea|Red Cabbage Bark Tree|c|20|20|||||e|
Andrographis paniculata|Green Chireta|h|0.8|0.3||||||1
Andromeda glaucophylla|Bog Rosemary|s|0.6||4|6|||e|2
Andromeda polifolia|Marsh Andromeda|s|0.3|0.6|5|9|||e|2
Andropogon gerardii|Big Bluestem|h|2|2|7|8||||
Andropogon virginicus|Broomsedge Bluestem|h|1.2||9|10||||
Androsace sarmentosa|Rock Jasmine|h|0.1|0.2|7|8||||
Androstephium caeruleum|Blue Funnel Lily|t|0.2||4|5||||1
Anemarrhena asphodeloides|Zhi Mu|h|0.5|1|8|9|||e|
Anemone altaica||h|0.2||5|5||||
Anemone canadensis|Canadian Anemone|h|0.6|0.3|5|7||||
Anemone cylindrica|Candle Anemone|h|0.5||7|8||||
Anemone flaccida||h|0.1||5|5||||1
Anemone narcissiflora|Narcissus-Flowered Anemone|h|0.6|0.5|5|5||||1
Anemone nemorosa|Wood Anemone|h|0.2|0.3|3|5||||
Anemone nikoensis||h|0.3||4|5||||1
Anemone obtusiloba||h|0.3||6|6||||
Anemone quinquefolia|Wind Flower|h|0.3||5|5||||
Anemone rivularis|Cao Yu Mei|h|0.6|0.3|4|7||||1
Anemone stolonifera||h|0.2||6|6||||1
Anemone virginiana|Tall Thimbleweed|h|0.6||7|7||||
Anemone vitifolia||h|1|0.5|7|7||||
Anemonella thalictroides|Rue-Anemone|h|0.1||4|4||||2
Anemopsis californica|Yerba Mansa|h|0.5|||||||3
Anethum graveolens|Dill|h|0.8|0.2|4|7|7|8||4
Angelica acutiloba|Dong Dang Gui|h|0.7||9|10||||2
Angelica anomala||h|1.5||7|8||||
Angelica archangelica|Angelica|h|1.5|0.8|7|8|8|9||3
Angelica atropurpurea|Purplestem Angelica|h|3||7|8||||2
Angelica crucifolia||h|0.8||8|10||||2
Angelica dahurica|Bai Zhi|h|1.8||7|8||||2
Angelica decursiva||h|1.5||8|9||||2
Angelica edulis||h|3||8|8||||2
Angelica genuflexa|Kneeling Angelica|h|1|||||||2
Angelica gigas|Giant Angelica|h|1.8||7|8||||2
Angelica glauca||h|2||7|8||||2
Angelica japonica||h|1||5|6||||3
Angelica keiskei||h|1.2||6|10||||2
Angelica koreana||h|1|||||||2
Angelica laxiflora||h||||||||
Angelica megaphylla||h|2||8|9||||2
Angelica montana||h|1.5|||||||2
Angelica polymorpha||h|1||8|9||||2
Angelica pubescens|Du Huo|h|1.8||7|8||||2
Angelica sinensis|Dang Gui - Dong Quai - Chinese Angelica|h|1|0.7|8|9||||
Angelica sylvestris|Wild Angelica|h|1.5||7|9|8|10||3
Angelica uchiyamanae||h||||||||
Angelica ursina||h|3|||||||2
Angiopteris fokiensis||h|||||||e|
Angophora cordifolia|Smooth-Barked Apple|c|30||||||e|
Angophora floribunda|Rough-Barked Apple|c|18||||||e|
Aniba rosaeodora|Brazilian Rosewood|c|20|15|||||e|2
Annona atemoya|Atemoya|u|8|8|||||d|5
Annona cherimola|Cherimoya|u|9|9|||||d|5
Annona liebmanniana|Hardshell custard-apple|c|20|20|||||e|4
Annona mucosa|Wild Sweetsop|c|12|12|||||e|5
Annona muricata|Sour Sop|u|7|7|||||e|4
Annona salzmannii|Beach Sugar Apple|c|12|10|||||e|4
Annona squamosa|Sugar Apple|u|6|6|||||d|5
Annona vepretorum|Araticum|u|6|6|||||e|4
Anoda cristata|Crested Anoda|h|0.8|||||||2
Anogeissus leiocarpa|African Birch|c|15|10|||||e|2
Anredera cordifolia|Madeira Vine|l|9|0.2|7|10|||e|2
Antennaria dioica|Catsfoot|h|0.1|0.6|6|7|||e|
Antennaria parvifolia|Littleleaf Pussytoes|h|0.2|||||||1
Antennaria rosea|Rosy Pussytoes|h|0.2|||||||1
Anthemis arvensis|Corn Chamomile|h|0.4|0.3|6|7||||
Anthemis cotula|Mayweed|h|0.6|0.3|7|9||||1
Anthemis tinctoria|Yellow Camomile|h|0.8|0.8|7|8|||e|
Anthoxanthum odoratum|Sweet Vernal Grass|h|0.5|0.3|4|6|5|7||2
Anthriscus cerefolium|Chervil|h|0.5|0.3|5|6||||3
Anthriscus sylvestris|Cow Parsley|h|1.2|0.6|4|6||||2
Anthyllis vulneraria|Kidney Vetch|h|0.2|0.6|6|9||||1
Antidesma bunius|Bignay|c|10|10|||||e|4
Antirrhinum majus|Snapdragon|h|1|0.2|7|9||||1
Aphananthe aspera||c|20||4|5|9|10|d|1
Aphanes arvensis|Parsley Piert|h|0.1|0.2|4|10||||2
Apios americana|Ground Nut|h|1.2||6|9||||5
Apios fortunei|Hodo|h|2|||||||5
Apios priceana|Traveler's delight|h|3|||||||5
Apium annuum||h|0.1|||||||
Apium australe||h|0.6|||||||3
Apium filiforme||h|0.3|||||||3
Apium graveolens|Wild Celery. Ajmod|h|0.6|0.3|6|8|8|9||3
Apium graveolens dulce|Celery|h|0.6||6|8|8|9||4
Apium graveolens rapaceum|Celeriac|h|0.6||6|8|8|9||4
Apium graveolens secalinum|Leaf Celery|h|0.6||6|8|8|9||4
Apium insulare||h||||||||
Apium prostratum|Sea Celery|h|0.6|||||||3
Aplectrum hyemale|Putty Root|h|0.5|0.2|5|6||||
Apocynum androsaemifolium|Spreading Dogbane|h|0.6|1|7|7||||
Apocynum cannabinum|Indian Hemp|h|0.6|1|7|8||||2
Apocynum pictum|Kendyr|h|2|0.3||||||
Apocynum venetum||h|0.3|1|8|8||||
Apodanthera undulata|Loco Melon|l|2|||||||1
Aponogeton distachyos|Water Hawthorn|h|||4|10||||2
Aquilaria crassna|Agar Wood|c|20|15|||||e|
Aquilaria malaccensis|Agar Wood|c|20|8|||||e|1
Aquilaria sinensis|Agar Wood|c|15|12|||||e|
Aquilegia brevistyla|Smallflower columbine|h|0.9||6|8||||2
Aquilegia buergeriana||h|0.6||5|5||||2
Aquilegia canadensis|Wild Columbine|h|0.6|0.3|5|7||||2
Aquilegia coerulea|Rocky Mountain Columbine|h|0.6||4|7||||2
Aquilegia flabellata|Fan Columbine|h|0.3|0.2|4|7||||2
Aquilegia flavescens|Columbine|h|0.8||5|6||||2
Aquilegia formosa|Western Columbine|h|0.8|0.5|5|8||||2
Aquilegia formosa truncata|Columbine|h|0.9||5|8||||2
Aquilegia jonesii|Columbine|h|0.1|0.1|7|7||||2
Aquilegia karelinii||h|0.8|||||||2
Aquilegia pubescens|Columbine|h|0.5||5|6||||2
Aquilegia shockleyi||h|0.8||4|6||||2
Aquilegia vulgaris|Columbine|h|1|0.5|4|7||||2
Arabidopsis thaliana|Thale Cress|h|0.5||4|5||||
Arabis alpina|Alpine Rock Cress|h|0.2|0.4|3|5||||2
Arabis caucasica|Rock Cress|h|0.2|1|1|5|||e|2
Arabis hirsuta|Hairy rockcress|h|0.6||6|8||||1
Arabis lyrata|Rock Cress|h|0.3|||||||1
Arabis pendula||h|0.9|||||||1
Arabis sagittata||h|0.6|||||||1
Arabis serrata||h|0.3||7|8||||1
Arachis glabrata|Perennial peanut|h|0.3|0.3||||||1
Arachis hypogaea|Peanut|h|0.3|||||||4
Arachis pintoi|Pinto peanut|g|0.3|0.3||||||
Aralia chinensis|Chinese Angelica Tree|s|3.5||8|9|||d|2
Aralia continentalis|Manchurian Spikenard|h|2||7|8||||2
Aralia cordata|Udo|h|1.8||7|8||||4
Aralia elata|Japanese Angelica Tree|u|6|6|8|9|||d|3
Aralia hispida|Bristly Sarsaparilla|s|1||5|6|||d|2
Aralia mandschurica|Manchurian Angelica Tree|s|3.5||||||d|2
Aralia nudicaulis|Wild Sarsaparilla|h|0.4|0.3|6|6|8|9||4
Aralia racemosa|American Spikenard|h|1.8|1.2|6|6||||3
Aralia schmidtii|Sakhalin Spikenard|h|3||7|8||||2
Aralia spinosa|Hercule's Club|u|9||8|9|||d|2
Araucaria angustifolia|Parana Pine. Brazilian-pine|c|35|28|||||e|3
Araucaria araucana|Monkey Puzzle Tree|c|30|15|6|7|9|10|e|5
Araucaria bidwillii|Bunya-Bunya|c|40||6|6|9|10|e|3
Araujia sericifera|Cruel Plant|l|10||9|9|||e|1
Arbutus andrachne|Grecian StrawberryTree|u|6|6|3|4|9|10|e|3
Arbutus arizonica|Arizona Maderone|c|15||5|5|10|11|e|3
Arbutus canariensis|Canary Madrona|c|10||6|7|||e|2
Arbutus menziesii|Madrona|c|15|15|4|5|10|10|e|3
Arbutus texana|Texas Madrone|u|8||3|3|8|8|e|2
Arbutus unedo|Strawberry Tree|u|9|8|10|12|10|12|e|4
Arbutus x andrachnoides||c|10|8|10|11|||e|4
Arbutus xalapensis|Madrono|c|12||7|8|||e|3
Archidendron jiringa|Jengkol|c|20|20|||||e|4
Arctium lappa|Great Burdock|h|2|1|7|9|9|10||4
Arctium minus|Lesser Burdock|h|1||7|9|9|10||4
Arctostaphylos alpina|Alpine Bearberry|s|0.1|0.1|4|6|||d|2
Arctostaphylos columbiana|Hairy Manzanita|s|1.5||3|5|||e|2
Arctostaphylos glauca|Bigberry Manzanita|s|4||4|5|||e|2
Arctostaphylos manzanita|Manzanita|s|2|2|2|4|||e|3
Arctostaphylos nevadensis|Pine-Mat Manzanita|s|0.1|1|4|5|||e|2
Arctostaphylos parryana|Parry Manzanita|s|1.8||||||e|1
Arctostaphylos patula|Greenleaf Manzanita|s|2|2|3|5|8|10|e|3
Arctostaphylos pringlei|Stickleaf Manzanita|s|2|||||||3
Arctostaphylos pungens|Grayleaf manzanita|s|2||||||e|3
Arctostaphylos stanfordiana|Stanford's manzanita|s|1.5|1.5|3|5|||e|3
Arctostaphylos tomentosa|Downy Manzanita|s|1.5||3|5|||e|3
Arctostaphylos uva-ursi|Bearberry|s|0.1|1|4|7|7|9|e|3
Ardisia crenata|Coralberry|s|2|2|6|7|||e|
Ardisia crispa||s|1.2|2|6|7|||e|1
Ardisia japonica|Marlberry|s|0.5||8|9|||e|
Ardisia sieboldii|Duo Zhi Zi Jin Niu|s|6||3|6|1|4|e|1
Areca catechu|Betel Palm|c|15|8|||||e|3
Arenaria serpyllifolia|Thyme-Leaf Sandwort|h|0.3||6|8||||2
Arenga pinnata|Solitary Sugar Palm|c|15|10|||||e|4
Argania spinosa|Argan Tree|u|7|12|||||e|4
Argemone albiflora|White Prickly Poppy|h|1.5|0.5|5|8||||
Argemone mexicana|Prickly Poppy|h|0.6|0.5|6|8||||1
Argyranthemum foeniculaceum||h|1||1|4||||1
Arisaema amurense|Tian Nan Xing|h|0.5|0.5||||||2
Arisaema consanguineum|Tian Nan Xing|h|1|0.3|6|7||||1
Arisaema costatum||h|0.6|0.4|6|7||||2
Arisaema dracontium|Green-Dragon|h|0.8|0.5|5|5||||1
Arisaema flavum||h|0.4||6|7||||2
Arisaema jacquemontii||h|0.6|0.3|6|7||||2
Arisaema negishii||h||||||||2
Arisaema peninsulare||h|0.2|||||||1
Arisaema quinatum|Indian Turnip|h|1|||||||1
Arisaema ringens||h|0.3|0.3|4|5||||
Arisaema serratum||h|0.9||3|3||||2
Arisaema thunbergii||h|0.6||4|5||||
Arisaema tortuosum|Arisaema|h|0.6|0.3|5|6||||2
Arisaema triphyllum|Jack In The Pulpit|h|0.6|0.5|6|7||||3
Arisaema utile||h|0.5|0.3|5|6||||2
Arisarum vulgare|Friar's Cowl|h|0.5||5|5||||2
Aristolochia clematitis|Birthwort|h|0.7|0.5|7|9||||
Aristolochia contorta|Ma Dou Ling|h|1.5||5|7||||1
Aristolochia debilis|Ma Dou Ling|h|1|1|7|8||||1
Aristolochia fangchi|Guan Fang Chi|l|||5|6||||
Aristolochia kaempferi||h|1||4|5||||
Aristolochia macrophylla|Pipevine|l|7||6|8||||
Aristolochia molissima||l|1||4|6||||
Aristolochia reticulata|Texas Dutchman's Pipe|h|0.4||5|7||||
Aristolochia rotunda|Snakeroot|h|0.6||4|6||||
Aristolochia serpentaria|Virginia Snakeroot|h|0.5|0.5|6|8||||
Aristolochia tomentosa|Dutchman's Pipe|h|10|1|7|8||||
Aristotelia chilensis|Macqui|s|3|5|5|5|8|9|e|3
Aristotelia serrata||u|7.5||5|5|||d|3
Arjona patagonica|Macachi|h|0.2|||||||2
Armeria maritima|Sea Thrift|h|0.1|0.2|6|8|||e|1
Armoracia rusticana|Horseradish|h|0.7|0.8|5|6||||3
Arnebia benthamii||h|0.9||5|5||||
Arnebia euchroma||h|0.3||6|8||||
Arnica angustifolia alpina|Mountain Tobacco|h|0.5|||||||
Arnica cordifolia|Heartleaf Arnica|h|0.5||7|7||||
Arnica diversifolia|Rayless arnica|h|0.3|||||||
Arnica fulgens|Hillside Arnica|h|0.6|||||||
Arnica montana|Arnica|h|0.3|0.2|7|7||||
Aronia arbutifolia|Red Chokeberry|s|3|3|5|5|10|12|d|2
Aronia melanocarpa|Black Chokeberry|s|2.5|3|7|8|10|12|d|3
Aronia prunifolia|Purple Chokeberry|s|3|2.5|7|8|10|12|d|2
Arracacia xanthorrhiza|Peruvian Parsnip|h|1|||||||4
Artemisia abrotanum|Southernwood|s|1.2|1|9|10|||d|1
Artemisia absinthium|Wormwood|h|1|0.6|7|8||||1
Artemisia annua|Qing Hao|h|3|1|8|9||||1
Artemisia anomala|Anomalous Wormwood|h|1||7|11||||
Artemisia arborescens|Tree Wormwood|s|1|||||||
Artemisia argyi|Chinese Mugwort|h|1.5|||||||
Artemisia biennis|Biennial Wormwood|h|1|||||||1
Artemisia californica|California Sagebrush|s|2|||||||
Artemisia campestris|Field Southernwood|h|1.5||8|9||||1
Artemisia campestris glutinosa|Sticky Field Wormwood|h|1.5|||||||
Artemisia capillaris|Yin Chen Hao|s|0.5|0.5|8|10|||d|1
Artemisia carruthii|Carruth Wormwood|h|0.4|||||||1
Artemisia caruifolia|Carrot-leaved Wormwood|h|1||6|9||||1
Artemisia cina|Cina|s|1||8|10|||d|
Artemisia dracunculoides|Russian Tarragon|h|1|0.5|9|9||||2
Artemisia dracunculus|Tarragon|h|0.6|0.3|6|8||||4
Artemisia filifolia|Sand Sage|s|1.2|0.5|||||d|
Artemisia frigida|Fringed Wormwood|g|0.3|0.5||||||2
Artemisia glacialis|Glacier Wormwood|h|0.2|0.3||||||1
Artemisia gmelinii|Russian Wormwood|h|1.5||8|10||||1
Artemisia herba-alba|White Wormwood|s|0.3|||||||
Artemisia indica|Indian Wormwood; Indian Mugwort|h|1.2||8|10||||3
Artemisia japonica|Japanese Wormwood|h|1||8|10||||1
Artemisia keiskeana|Keiske’s Wormwood|h|0.6||8|11||||2
Artemisia laciniata|Siberian wormwood|h|1|||||||1
Artemisia lactiflora|White Mugwort|h|1.5|0.5|8|10||||
Artemisia lancea|Lance-leaved Wormwood|h|1.2||8|10||||1
Artemisia ludoviciana|White Sage|h|1|1|8|10|9|10||2
Artemisia ludoviciana gnaphalodes|White Sage|h|1|||||||
Artemisia maritima|Sea Wormwood|s|0.6||8|9|||d|1
Artemisia mexicana|Mexican White Sagebrush|h|1|||||||
Artemisia michauxiana|Mountain Sagewort|h|0.5|||||||2
Artemisia monophylla|One-leaved Mugwort|h|1||8|10||||1
Artemisia montana|Mountain Mugwort|h|1.8||8|9||||1
Artemisia nova|Black Sagebrush|s|0.5||||||e|
Artemisia persica|Persian Wormwood|h|0.5||7|10||||
Artemisia princeps|Japanese Mugwort; Yomogi|h|1.2||7|11||||2
Artemisia rubripes|Red-stem Mugwort|h|1.8||8|10||||1
Artemisia sacrorum|Russian Wormwood|h|1||8|10||||1
Artemisia schmidtiana|Sagebrush|h|0.3|0.6|8|11||||1
Artemisia scoparia|Redstem wormwood|h|0.6|||||||1
Artemisia sibirica|Siberian Filifolium|h|0.5||6|9||||1
Artemisia sieversiana|Sievers’ Wormwood|h|0.8||8|10||||1
Artemisia stelleriana|Beach Wormwood|h|0.5|0.6|7|9|||e|1
Artemisia stolonifera|Stoloniferous Mugwort|h|1||7|11||||1
Artemisia sylvatica|Woodland Mugwort|h|1||8|10||||1
Artemisia tilesii|Wormwood|h|1.5|||||||1
Artemisia tridentata|Sage Brush|s|2.5||10|10|10|11|e|2
Artemisia tripartita|Threetip Sage Brush|s|1.8||7|8||||2
Artemisia umbelliformis|Alpine Wormwood|h|0.2|||||||1
Artemisia vestita|Woolly Wormwood|h|1.2||8|10||||
Artemisia vulgaris|Mugwort|h|1.2|0.7|7|9||||2
Artemisia wrightii|Wright’s Wormwood|h|0.4|||||||1
Arthrocnemum fruticosum|Glasswort|h|0.6|||||||1
Arthrocnemum subterminale|Glasswort|h|0.3||6|9||||3
Arthromeris wallichiana||h|0.6|||||||1
Arthropodium cirrhatum|Rock-lily|h|1|0.3|5|5|||e|1
Arthropodium milleflorum|Pale Vanilla Lily|h|0.3||5|5||||3
Arthropodium minus|Small Vanilla Lily|h|0.3||5|5||||2
Artocarpus altilis|Breadfruit|c|18|18|||||e|5
Artocarpus camansi|Breadnut|c|15|15|||||e|4
Artocarpus heterophyllus|Jackfruit|c|15|15|||||e|5
Artocarpus integer|Champedak|c|20|20|||||e|4
Artocarpus mariannensis|Seeded breadfruit|c|15|15|||||e|4
Artocarpus odoratissimus|Marang|c|25|20|||||e|4
Arum dioscoridis||h|0.3|0.3|5|5||||2
Arum italicum|Italian lords and ladies|h|0.4|0.3|4|5||||2
Arum maculatum|Cuckoo Pint|h|0.5||4|5||||2
Aruncus dioicus|Goat's Beard|h|2|3|6|8||||2
Arundinaria gigantea|Canebrake bamboo|s|9||||||e|3
Arundinaria spp|Running Bamboo|s|10|3|||||e|3
Arundinella hookeri||h|6||||||e|
Arundinella nepalensis||h|2||||||e|
Arundo donax|Giant Reed|h|6|4|9|9||||3
Asarum arifolium||h|0.2||5|5|||e|
Asarum blumei||h|0.2||5|5|||e|
Asarum canadense|Snake Root|h|0.1|0.5|5|5|||d|3
Asarum caudatum|Wild Ginger|h|0.1|0.3|7|8|||e|3
Asarum dilatatum||h||||||||2
Asarum europaeum|Asarabacca|h|0.1|0.5|5|8|||e|
Asarum forbesii|Du Heng|h|0.2||4|5||||
Asarum heterotropoides||h|0.2||5|5||||
Asarum maximum||h|0.5||5|6||||
Asarum nipponicum||h|0.1|||||||1
Asarum reflexum||h|0.2||5|5||||2
Asarum shuttleworthii|Asarabacca|h|0.1|0.3|5|5|||e|2
Asarum sieboldii|Wild Ginger|h|0.2||4|5||||
Asarum splendens|Chinese Wild Ginger|g|0.2|0.6|||||e|3
Asarum takaoi||h|0.1|||||||1
Asclepias asperula|Spider milkweed|h|0.6|1|7|8|8|10||4
Asclepias brachystephana|Bract milkweed|h|0.3|||||||
Asclepias californica|California Milkweed|h|0.5|||||||2
Asclepias currasavica|Blood Flower|h|2|0.3|||||e|
Asclepias decumbens||h|0.9|||||||2
Asclepias eriocarpa|Woollypod Milkweed|h|0.9||7|8||||2
Asclepias erosa|Desert Milkweed|h|0.8|||||||3
Asclepias fascicularis|Mexican milkweed|h|0.8|||||||1
Asclepias galioides|Bedstraw Milkweed|h|0.4|||||||2
Asclepias hallii|Purple Silkweed|h|1|0.6|6|8|9|9||3
Asclepias incarnata|Swamp Milkweed|h|1.2||7|8|9|9||3
Asclepias involucrata|Dwarf Milkweed|h||||||||2
Asclepias lanceolata|Purple Silkweed|h|1.2||6|8|9|9||2
Asclepias latifolia|Broadleaf Milkweed|h|0.8|||||||
Asclepias mexicana||h|0.8|||||||1
Asclepias ovalifolia|Oval-leaf milkweed|h|0.6|1|7|8|8|10||2
Asclepias pumila|Low Milkweed|h|0.4||7|8|8|10||2
Asclepias purpurascens|Purple Milkweed|h|0.8||6|8|9|9||2
Asclepias quadrifolia|Fourleaf Milkweed|h|0.5||7|8|8|10||2
Asclepias rubra|Red Silkweed|h|1.2||6|8|9|9||3
Asclepias speciosa|Showy Milkweed|h|0.8|0.6|6|8|9|9||4
Asclepias subulata|Rush Milkweed|h|2|||||||
Asclepias subverticillata|Poison Milkweed|h|0.4|||||||1
Asclepias sullivantii|Prairie milkweed|h|1.2||7|7||||
Asclepias syriaca|Common Milkweed|h|1|1|7|8|8|10||3
Asclepias tuberosa|Pleurisy Root|h|0.8|0.5|7|9||||3
Asclepias viridiflora|Green Milkweed|h|1|1|7|8|8|10||3
Asimina triloba|Papaw|s|4.5|4|5|6|10|10|d|4
Aspalathus linearis|Rooibos|s|2||7|8||||3
Asparagus abyssinicus||h||||||||2
Asparagus acutifolius|Wild asparagus|h|1.5||8|9|||e|3
Asparagus adscendens||s|||||||e|2
Asparagus albus||h|1|||||||1
Asparagus aphyllus||h|1|||||||2
Asparagus cochinchinensis|Chinese Asparagus|h|1.5|1|5|6|9|9||3
Asparagus dauricus||h|0.6||5|6||||1
Asparagus filicinus|Fern Asparagus|h|0.7||5|6||||2
Asparagus maritimus||h|0.6|||||||1
Asparagus officinalis|Asparagus|h|1.5|0.8|8|8||||4
Asparagus racemosus|Shatavari|h|7||7|8||||3
Asparagus sauveolens||h|1|||||||1
Asparagus schoberioides||h|1||5|6||||2
Asparagus setaceus|Asparagus Fern|l|3||||||e|1
Asparagus stipularis||h|||7|8||||1
Asparagus tenuifolius||h|1||5|5||||1
Asparagus verticillatus||h|4|||||||2
Asperula cynanchica|Squinancy Wort|h|0.4||6|7||||
Asperula tinctoria|Dyer's Woodruff|h|0.3||6|6||||
Asphodeline lutea|King's Spear|h|1|1|6|7||||4
Asphodelus aestivus||h|1|0.3|6|8|||e|3
Asphodelus albus|Asphodel|h|1|0.5|5|6||||2
Asphodelus fistulosus|Onionweed|h|0.6||7|8||||2
Aspidistra elatior|Aspidistra|h|0.6|0.5|1|4|||e|
Aspidosperma album|Guatambu|c|25|18|||||e|
Aspidosperma eburneum|Eburneum|c|20|15|||||e|
Aspidosperma polyneuron|Peroba Rosa|c|15|10|||||e|
Aspidosperma quebracho-blanco|Quebracho|u||||||||
Asplenium adiantum-nigrum|Black Spleenwort|h|0.5||||||e|
Asplenium bulbiferum|Hen And Chicken Fern|h|0.3|0.3|||||e|1
Asplenium ceterach|Scale Fern|h|0.2|||||||
Asplenium ruta-muraria|Wall Rue|h|0.1|0.2|||||e|
Asplenium scolopendrium|Hart's Tongue Fern|h|0.6|0.5|||||e|
Asplenium trichomanes|Maidenhair Spleenwort|h|0.4||||||e|1
Astelia alpina||h|0.3|||||||2
Astelia grandis||h|2|||||||2
Astelia nervosa||h|0.5|1.5|||||e|2
Astelia solandri||h|2||||||e|2
Aster amellus|Ialian Aster|h|0.7|0.5|9|10||||2
Aster cordifolius|Common Blue Wood Aster|h|1.5|1|9|10||||2
Aster diplostephioides||h|0.5||8|10||||
Aster fastigiatus||h|0.6||8|10||||2
Aster glehnii||h|1.5||8|10||||1
Aster hauptii||h|0.6||9|10||||1
Aster kantoensis||h|0.5|||||||2
Aster koraiensis||h||||||||1
Aster lanceolatus|White Panicle Aster|h|2|1|9|10||||
Aster macrophyllus|Bigleaf Aster|h|0.6|0.6|8|10||||2
Aster novae-angliae|New England Aster|h|1.5|1|9|10||||
Aster novi-belgii|Michaelmas Daisy|h|1.2|1|9|10||||
Aster puniceus|Purplestem Aster|h|1.3|1|9|10||||
Aster scaber||h|1.2||8|10||||3
Aster tataricus|Tartarian Aster|h|2|1.2|9|10||||1
Aster tripolium|Sea Aster|h|0.9||7|10||||2
Aster yomena||h|1.5||8|10||||1
Astilbe chinensis|Pumila Spirea|h|0.7|0.5|7|8||||1
Astilbe longicarpa||h|1||7|10|8|11||1
Astilbe thunbergii|Astilbe|h|0.5||5|5||||1
Astragalus aboriginorum|Indian Milkvetch|h|0.3|||||||2
Astragalus adscendens|Persian Manna|s|||||||d|2
Astragalus boeticus|Swedish Coffee|h|0.6||7|8||||2
Astragalus brachycalyx||s|||||||d|2
Astragalus canadensis|Canadian Milkvetch|h|1||7|7||||3
Astragalus carduchorum||s|||||||d|2
Astragalus chartostegius||s|||||||d|1
Astragalus chinensis|Hua Huang Qi|h|0.7|0.5|6|7||||
Astragalus christianus||h|0.2|0.5||||||2
Astragalus complanatus|Bei Bian Huang Qi|h|0.8||7|9||||
Astragalus crassicarpus|Ground Plum|h|0.5|||||||4
Astragalus creticus||s|||||||d|2
Astragalus densissimus||s|0.5||||||d|2
Astragalus diphysus|Specklepod Milkvetch|h||||||||3
Astragalus echinus||h|0.5|||||||1
Astragalus edulis|Milkvetch|h|0.3|||||||2
Astragalus exscapus||h|0.3||7|8||||
Astragalus floridus|Duo Hua Huang Qi|h|0.3||7|8||||
Astragalus florulentus||s|||||||d|2
Astragalus garbancillo||s||||||||
Astragalus globiflorus||s|0.2|||||||2
Astragalus glycyphyllos|Milk Vetch|g|0.2|0.5|7|8||||1
Astragalus gummifer|Tragacanth|s|0.3|0.3|||||e|2
Astragalus hamosus|European milkvetch|h|0.6|0.5|5|7|7|9||1
Astragalus henryi|Qin Ling Huang Qi|h|0.8||7|8||||1
Astragalus hoantchy|Wu La Te Huang Qi|h|0.4||6|7||||1
Astragalus kurdicus||s|0.2||||||d|2
Astragalus leioclados||s|||||||d|2
Astragalus massiliensis||s|0.3||||||d|3
Astragalus membranaceus|Huang Qi|h|0.3|0.3|6|8||||
Astragalus microcephalus||s|0.5||||||d|2
Astragalus mongholicus|Mongolian Astragalus|h|0.8||6|8||||
Astragalus multiceps||s|0.5|||||||1
Astragalus parnassi cylleneus||h||||||||2
Astragalus pictus-filifolius|Painted Milkvetch|h|0.3|||||||4
Astragalus piletocladus||s|0.9||||||d|2
Astragalus pycnocladus||s|||||||d|2
Astragalus reflexistipulus||h|0.5|||||||2
Astragalus shinanensis||h|0.3|||||||1
Astragalus sinicus|Chinese Milk Vetch|h|0.2||4|7|6|8||3
Astragalus sirinicus||s|0.3||||||d|2
Astragalus stenonychioides||s|0.3||||||d|2
Astragalus strobiliferus||s|0.1||||||d|2
Astragalus stromatodes||s|||||||d|2
Astragalus turkmenorum||s|0.6||||||d|2
Astragalus umbellatus|Tundra milkvetch|h|0.2|||||||2
Astrantia major|Great Masterwort|h|0.8|0.5|5|7||||
Astrebla pectinata|Barley Mitchell Grass|h|1|||||||1
Astrebla squarrosa|Bull Mitchell grass|h|1.5|0.1||||||4
Astrocaryum vulgare|Tucuma. Awarra palm|c|15|8|||||e|4
Astroloma conostephioides||h||||||||
Astroloma humifusum|Cranberry Heath|s|0.1|0.5|5|6|||e|3
Astroloma pinifolium|Pine Heath|s|1||8|10|||e|3
Astroloma serratifolium|Kondrung|s|1|||||||
Astronium balansae|Astronium|c|15|15|||||d|
Astronium urundeuva|Urunday|c|10|8|||||d|
Asyneuma pulchellum||h||||||||
Asyneuma salignum||h||||||||
Ateleia glazioveana|TIMBO|c|13|13|||||d|
Athamantha cretensis|Candy Carrot|h|0.6||7|8||||1
Athamantha sicula||h||||||||2
Athamantha turbith|Candy Carrot|h|0.6|0.3|7|8||||2
Atherosperma moschatum|Black Sassafras|c|30|10|||||e|2
Athrotaxis selaginoides|King William Pine|c|30|6|||||e|
Athyrium filix-femina|Lady Fern|h|0.6|0.5|||||d|1
Athyrium melanolepis||h|0.3|||||||1
Athyrium niponicum|Painted Fern|h|0.3|0.3||||||1
Athyrium rubripes||h|0.1|||||||1
Athyrium squamigerum||h|0.3|||||||1
Athyrium yokoscense||h|0.3|||||||1
Atractylis gummifera||h|0.6|||||||1
Atractylodes japonica|Japanese Atractylodes|h|0.8||8|10||||2
Atractylodes lancea|Cang Zhu|h|1||7|10||||1
Atractylodes macrocephala|Bai Zhu|h|0.5|0.4|7|8||||
Atraphaxis spinosa||s|0.6|1.2|8|9|||d|2
Atriplex argentea|Silvery Orach|h|0.5||7|9|8|10||3
Atriplex argentea expansa|Silverscale Saltbush|h|0.6||7|9|8|10||2
Atriplex californica|California Orach|h|0.1||7|8|8|10||3
Atriplex canescens|Grey Sage Brush|s|1.8|1.8|7|7|8|8|e|3
Atriplex carnosa|Thickleaf Orach|h|0.9||7|9|8|10||2
Atriplex cinerea|Grey Saltbush|s|2|||||||3
Atriplex confertifolia|Shadscale|s|1.5||6|6|8|8|e|3
Atriplex coronata|Crownscale|h|0.4||7|9|8|10||2
Atriplex dimorphostegia||h|0.2||6|7|6|7||2
Atriplex elegans|Wheelscale Saltbush|h|0.2||7|9|8|10||3
Atriplex glabriuscula|Scotland orache|h|0.3||||8|9||2
Atriplex gmelinii|Gmelin's saltbush|h|0.5||7|9|8|10||2
Atriplex halimus|Sea Orach|s|2|3|7|7|||e|5
Atriplex hastata|Hastate Orach|h|0.8||7|9||||3
Atriplex hortensis|Orach|h|1.8|0.3|7|8|9|9||4
Atriplex lapathifolia||h|0.9|||||||3
Atriplex lentiformis|Quail Bush|s|3||5|9|7|10|e|2
Atriplex littoralis|Grassleaf orache|h|0.7|||||||2
Atriplex maximowicziana|Maximowicz's saltbush|h|0.8|||||||2
Atriplex mucronata||h|0.4||7|9||||2
Atriplex nummularia|Giant Saltbush|s|3.5||5|7|||e|3
Atriplex nuttallii|Nuttall's Saltbush|s|0.9||7|8|||e|4
Atriplex obovata|Mound Saltbrush|s|1|||||||3
Atriplex patula|Spreading Orach|h|0.8||7|9|8|10||3
Atriplex polycarpa|Cattle spinach|s|1|||||||1
Atriplex powellii|Powell's Saltweed|h|0.7||7|9|8|10||3
Atriplex rosea|Tumbling or redscale saltweed|h|0.6|||||||2
Atriplex saccaria|Sack Saltbush|h|0.3|||||||3
Atriplex semibaccata|Australian Saltbush. Australian saltbush|s|0.5|1.5|||||e|3
Atriplex serenana|Bractscale|h|3||7|8|8|9||3
Atriplex subcordata||h|0.5|||||||2
Atriplex tatarica|Tatarian orache|h|1.5||7|9|7|9||2
Atriplex torreyi|Torrey’s Saltbrush|s|1|||||||3
Atriplex truncata|Wedgescale Saltbush|h|0.5|0.9|7|9|8|10||3
Atriplex wrightii|Wright’s Saltweed|s|1|||||||3
Atropa acuminata|Indian Belladonna|h|0.9|0.8|6|8||||
Atropa bella-donna|Deadly Nightshade|h|0.9|0.8|6|8||||
Attalea butyracea|Wine Palm|c|20|15|||||e|4
Attalea colenda|Palma real|c|25|20|||||e|4
Attalea funifera|Bahia Piassava|c|15|10|||||e|1
Attalea maripa|Inaja|c|15|15|||||e|3
Attalea speciosa|Babassu|c|30|20|||||e|4
Aubrieta deltoidea|Aubretia|h|0.2|0.3|4|5|||e|
Aucuba japonica|Spotted Laurel|s|3|2.5|3|4|||e|1
Aurinia saxatilis|Golden Alyssum|h|0.3|0.3|4|6|||e|
Avena abyssinica|Abyssinian Oat|h|||6|7|8|10||2
Avena barbata|Slender Oat|h|||6|7|8|10||2
Avena brevis||h|||6|7|8|10||2
Avena byzantina|Red Oat|h|||6|7|8|10||2
Avena fatua|Wild Oats|h|1.2||6|7|8|10||3
Avena ludoviciana|Oats|h|||6|7|8|10||2
Avena nuda|Naked Oat|h|0.9|0.1|6|7|8|10||4
Avena nudibrevis||h|||6|7|8|10||2
Avena orientalis|Hungarian Oat|h|||6|7|8|10||3
Avena sativa|Oats|h|0.9|0.1|6|7|8|10||3
Avena sterilis|Sterile Oats|h|1||6|7|8|10||3
Avena strigosa|Bristle Oats|h|0.9||6|7|8|10||2
Avena wiestii||h|||6|7|8|10||2
Averrhoa carambola|Carambola|u|8|8|||||e|4
Azadirachta indica|Neem|c|15|15|||||e|2
Azara microphylla||s|6|5|2|4|||e|1
Azolla filiculoides|Azolla|h|0.1|||||||
Azolla pinnata|Water Fern|h|||||||e|
Azorella caespitosa||h|0.2|0.6|||||e|2
Azorella diapensioides|Llareta|s|1||||||e|
Azorella filamentosa||h|0.2||||||e|1
Azorella fuegiana||h|0.1||||||e|1
Azorella lycopodioides||h|0.3||||||e|1
Azorella selago||h|0.6|1|||||e|1
Azorella trifurcata||h|0.1|0.5|||||e|1
Azorella yareta||h|||||||e|
Azorina vidalii||s|0.3|0.3|6|7|||e|3
Babiana plicata|Baboon Root|t|0.2|0.1|5|6||||1
Baccharis genistelloides|Carqueja|h|2|2|||||e|
Baccharis halimifolia|Bush Groundsel|s|3.5|3.5|10|10|||d|
Baccharis patagonica||s|3|3|5|5|||e|
Baccharis pilularis|Dwarf Chaparral Broom|s|0.5||7|8|||e|
Baccharis sarothroides|Desert Broom|s|3|||||||1
Baccharis viminea|Mule's Fat|s|4||5|7|||e|1
Baccharoides hymenolepis|Baccharoides|s|4|3|||||e|4
Backhousia myrtifolia|Grey Myrtle|s|12||5|5|||e|
Bacopa monnieri|Herb of Grace|h|0.3|0.3||||||3
Bactris gasipaes|Peach Palm|c|15|7|||||e|5
Baeckea gunniana||s|1.5|2|||||e|1
Baikiaea plurijuga|Rhodesian Teak|c|15|20|||||e|1
Baillonella toxisperma|African Pearwood|c|50|40|||||d|3
Balanites aegyptiaca|Desert Date. Desert date|u|6|4|||||e|3
Ballota acetabulosa|Greek horehound|h|0.5|0.8|||||e|
Ballota nigra|Black Horehound|h|0.9|0.8|6|10||||
Ballota pseudodictamnus||h|0.6|0.9|||||e|
Balsamorhiza deltoidea|Deltoid Balsamroot|h|0.6||5|6||||4
Balsamorhiza hookeri|Balsam Root|h|0.3|0.3|5|6||||3
Balsamorhiza incana|Hoary Balsamroot|h|0.9||7|7||||3
Balsamorhiza sagittata|Oregon Sunflower|h|0.3||7|7||||3
Bambusa atra|Clumping Bamboo. Long pipe bamboo.|s|8|2|||||e|2
Bambusa bambos|Giant Thorny Bamboo|s|30|25|||||e|3
Bambusa blumeana|Spiny Bamboo. Spiny bamboo|s|20|10|||||e|2
Bambusa heterostachya|Malay Dwarf Green|s|8|4|||||e|
Bambusa multiplex|Hedge Bamboo|s|4.5|5|||||e|2
Bambusa nutans|Nodding Bamboo|s|12|5|||||e|2
Bambusa odashimae|Odashimae Bamboo|s|15|10|||||e|4
Bambusa oldhamii|Ryoku-Chiku|s|6||7|10|||e|2
Bambusa pervariabilis|Clumping Bamboo|s|8|2|||||e|3
Bambusa polymorpha|Burmese bamboo|s|12|8|||||e|2
Bambusa textilis|Clumping Bamboo. Weaver's bamboo|s|8|1.5|||||e|3
Bambusa tulda|Bengal Bamboo. Spineless Indian bamboo|s|15|8|||||e|2
Bambusa vulgaris|Common Bamboo|s|20|10|||||e|3
Banisteriopsis caapi|Yage|l|30|1|||||e|
Banksia integrifolia|Coast Banksia|u|9||8|12|||e|2
Banksia marginata|Silver Banksia|u|9||8|12||||2
Baphia nitida|Camwood|c|10|10|||||e|2
Baphicacanthus cusia||h|0.6|||||||
Baptisia australis|Wild Indigo|h|1.5|0.6|7|8||||
Baptisia bracteata|Plains Wild Indigo|h|0.7|0.6|5|6||||
Baptisia lactea|Wild Indigo|h|2||5|5||||
Baptisia pendula|White False Indigo|h|1|0.6|6|7||||
Baptisia tinctoria|Wild Indigo|h|0.9|0.5|7|8||||1
Barbarea australis||h|0.5|||||||2
Barbarea orthoceras|American Yellowrocket|h|0.5|||||||3
Barbarea stricta|Small-flowered winter-cress|h|0.8|||||||2
Barbarea verna|Land Cress|h|0.3|0.3|5|7|6|8||3
Barbarea vulgaris|Yellow Rocket|h|0.4||5|8||||3
Barringtonia edulis|Vutu kana|c|12|8|||||e|4
Barringtonia novae hiberniae|Pao Nut|c|10|7|||||e|4
Barringtonia procera|Pao nuts|c|10|8|||||e|4
Basella alba|Malabar Spinach|l|9||5|9|||e|4
Bassia scoparia|Summer Cypress|h|0.3||9|9|10|10||2
Bauhinia forficata|Brazilian Orchid Tree|c|12|10|||||d|
Bauhinia petersiana|White bauhinia|u|7|7|||||d|3
Bauhinia purpurea|Orchid Tree|c|10|9|||||e|2
Bauhinia thonningii|Camel's foot tree|u|5|4|||||e|3
Bauhinia vahlii|Malu Creeper|l|20|1|||||e|2
Bauhinia variegata|Mountain Ebony|c|12||||||d|1
Beckmannia eruciformis|Sloughgrass|h|1.5||5|6|7|8||2
Beckmannia syzigachne|American Sloughgrass|h|1||5|6||||3
Begonia grandis evansiana|Hardy Begonia|h|1||7|8||||
Begonia palmata||h|0.4||7|8||||1
Begonia picta||h|0.2||8|9||||2
Beilschmiedia sikkimensis||u|||||||e|
Beilschmiedia tawa|Tawa|c|25||||||e|2
Belamcanda chinensis|Leopard Lily|h|1|0.3|8|10||||1
Bellevalia romana|Roman Hyacinth|t|0.3|||||||2
Bellis perennis|Daisy|h|0.2|0.2|||||e|2
Benincasa hispida|Wax Gourd|h|6||7|9|8|11||3
Berberidopsis corallina|Coral Plant|l|5||7|9|||e|
Berberis aggregata|Salmon Barberry|s|1.5|1.5|6|7|9|11|d|3
Berberis amurensis||s|3.5||5|6|||d|2
Berberis angulosa|Large-Flowered Barberry|s|1||5|5|||d|3
Berberis aristata|Chitra|s|3.5||5|5|||e|4
Berberis asiatica|Chutro|s|3.5||5|5|||e|4
Berberis buxifolia|Magellan Barberry|s|2.5|3|4|4|||e|4
Berberis calliantha||s|0.7||5|6|||e|2
Berberis canadensis|Allegheny Barberry|s|1.8||5|5|8|8|d|3
Berberis capillaris||s|1||5|5|||d|2
Berberis chengii||s|||||||e|1
Berberis chinensis||s|||6|7|||d|1
Berberis chitria||s|4|3|6|7|9|10|e|2
Berberis concinna||s|1||5|6|||d|2
Berberis cooperi||s|1.5||6|7|||d|3
Berberis darwinii|Darwin's Barberry|s|3|3.5|4|5|7|8|e|4
Berberis empetrifolia||s|0.3|0.8|5|5|9|10|e|2
Berberis everstiana||s|1.5||5|6|8|9||2
Berberis fendleri|Colorado Barberry|s|1.5||5|5|||d|3
Berberis flexuosa||s||||||||1
Berberis gagnepainii||s|2.4|2|6|6|9|10|e|2
Berberis georgii|Barberry|s|3||5|6|9|10|d|3
Berberis heterophylla||s|1.5||||||e|1
Berberis jaeschkeana||s|0.8||||||d|1
Berberis koreana|Korean Barberry|s|1.5||5|6|||d|1
Berberis lycium||s|3||5|6|||e|3
Berberis parisepala||s|3||5|5|||d|2
Berberis rariflora||s|||||||e|2
Berberis rubrostilla||s|1.5|1.5|6|7|||d|3
Berberis ruscifolia||s|||||||d|2
Berberis sherriffii||s|2||||||d|1
Berberis sibirica||s|0.6||6|7|||d|2
Berberis sieboldii||s|1||5|5|||d|1
Berberis sikkimensis||s|1.5||5|5|||d|2
Berberis soulieana||s|1.5||6|7|||e|1
Berberis thunbergii|Japanese Barberry|s|2|3|5|5|||d|2
Berberis tomentosa||s|||||||d|1
Berberis ulcina||s|0.6||5|6|9|10||2
Berberis verruculosa||s|1.8|1.8|7|8|||e|2
Berberis vulgaris|European Barberry|s|3|2|5|6|9|10|d|3
Berberis wallichiana||s|3|||||||2
Berberis wilsoniae|Wilson barberry|s|1|2|6|7|||e|3
Berberis x carminea||s|2|2|||9|11|d|3
Berberis x lologensis||s|2.5|2.5|4|5|8|9|e|3
Berberis x stenophylla||s|2.5|2.5|4|5|8|9|e|3
Berchemia flavescens||l|5||6|8|5|7|d|2
Berchemia lineata||l|4||7|8|11|11|d|2
Berchemia racemosa||l|12||7|8|6|8|d|2
Bergenia ciliata||h|0.3|0.5|3|5|||e|1
Bergenia cordifolia|Siberian-tea|h|0.3|0.8|3|4|||e|
Bergenia crassifolia|Siberian Tea|h|0.3|0.8|3|4|||e|2
Bergenia purpurascens||h|0.5|0.3|3|5|||e|
Bertholletia excelsa|Brazil Nut|c|40|25|||||e|5
Berula erecta|Cutleaf Waterparsnip|h|1||7|9||||1
Beta lomatogona|Beet|h|0.5|||||||2
Beta trigyna|Beet|h|0.9|0.5|6|7||||2
Beta vulgaris altissima|Sugar Beet|h|1.5|0.2||||||4
Beta vulgaris cicla|Spinach Beet|h|0.9|||||||4
Beta vulgaris craca|Beetroot|h|0.9|||||||4
Beta vulgaris flavescens|Swiss Chard|h|0.9|||||||4
Beta vulgaris maritima|Sea Beet|h|1.2||7|9||||2
Betula alleghaniensis|Yellow Birch|c|12|3|4|4|||d|3
Betula alnoides||c|40||4|4|||d|2
Betula ermanii|Gold Birch|c|25|5|4|4|||d|
Betula glandulosa|Scrub Birch|s|2||||||d|2
Betula kenaica|Kenai Birch|c|12||||||d|3
Betula lenta|Cherry Birch|c|24||4|4|||d|3
Betula nana|Dwarf Birch|s|0.3|0.5|5|5|||d|2
Betula nigra|River Birch|c|20||3|3|||d|3
Betula occidentalis|Water Birch|u|8||||||d|3
Betula papyrifera|Paper Birch|c|20|5|4|4|||d|3
Betula pendula|Silver Birch|c|20|10|4|4|||d|3
Betula platyphylla|White Birch|c|20||4|5|||d|2
Betula populifolia|Grey Birch|c|12||4|4|||d|2
Betula pubescens|White Birch|c|20|10|4|4|||d|3
Betula schmidtii|Schmidt's Birch|c|30||4|4|||d|
Betula utilis|Indian Paper Birch|c|20||4|4|||d|
Bidens aurea|Arizona beggarticks|h|1||9|10||||1
Bidens bigelovii|Bigelow's beggarticks|h|0.8|||||||3
Bidens bipinnata|Spanish Needles|h|1||9|10||||3
Bidens biternata||h||||||||
Bidens frondosa|Beggar Ticks|h|1.5||7|10||||1
Bidens parviflora||h|0.6||9|9||||1
Bidens pilosa|Beggar's Ticks|h|1||5|10||||4
Bidens tripartita|Burr Marigold|h|0.6|0.3|7|9||||2
Billardiera cymosa|Sweet Appleberry|l|||||||e|2
Billardiera longiflora|Appleberry|l|2.4||7|9|9|11|e|2
Billardiera scandens|Common Appleberry|l|3|3|||||e|2
Bixa orellana|Annatto (Lipstick Plant|u|5|4|||||e|3
Blackstonia perfoliata|Yellow Wort|h|0.5||6|10||||
Blechnum spicant|Hard Fern|h|0.3|0.3|||||e|2
Blephilia ciliata|Downy wood mint|h|0.7|0.4||||||3
Blephilia hirsuta|Hairy wood-mint or hairy pagoda plant|h|0.7|0.4||||||2
Bletilla striata|Hyacinth Orchid|t|0.4|0.3|5|6||||
Blighia sapida|Akee|c|20|20|||||e|3
Bloomeria aurea|Golden Stars|t|0.5|0.1|7|7||||1
Bloomeria crocea|Golden Stars|t|0.3|0.1|5|6||||1
Bobartia indica|Rush Iris|h|0.6|0.2|3|10|||e|
Boehmeria cylindrica|False Nettle|h|1||8|9||||
Boehmeria glomerulifera||s|4||11|1|||d|
Boehmeria longispica||s|1.2||6|8|||d|1
Boehmeria macrophylla||s|2.5||6|9|||d|
Boehmeria nipononivea|Ramie|h|1.5||9|10||||1
Boehmeria nivea|Ramie|h|1.8|1|9|10|||e|2
Boehmeria spicata||s|1||7|8|||d|1
Boehmeria tricuspis||h|0.8||7|8||||1
Boenninghausenia albiflora||s|1|1|7|9|||d|
Boerhavia coulteri|Coulter’s Spiderling|h|0.3|||||||1
Boerhavia diffusa|Tar Vine|h|0.1|0.5|6|9|6|9|e|2
Bolax gummifera|Bolax|h|||6|7|||e|2
Bolboschoenus maritimus|Cosmopolitan Bulrush|h|1|||||||5
Bolboschoenus robustus|Sturdy Bulrush|h|1|||||||4
Bomarea acutifolia|Yatzi|l|||8|10||||2
Bomarea edulis||l|3||8|10||||3
Bomarea salsilla||l|2||6|6||||2
Bombax ceiba|Red Silk Cotton Tree|c|25|22|||||d|2
Bongardia chrysogonum||h|0.2|0.2|5|5||||2
Boopsis australis||h||||||||2
Borago officinalis|Borage|h|0.6|0.3|6|10||||3
Borassus aethiopum|African Fan Palm|c|20|5|||||e|4
Borassus akeassii|African Fan Palm|c|10|5|||||e|4
Borassus flabellifer|Palmyra Palm|c|20|6|||||e|4
Borinda emeryi||s|5||||||e|
Borinda grossa||s|10|3|||||e|
Borojoa patinoi|Borojo|u|8|6|||||e|4
Boronia pinnata|Pinnate Boronia|s|2||||||e|
Boscia senegalensis|Aizen|s|8|10|||||e|4
Botrychium australe|Parsley Fern|h|0.5||||||e|1
Botrychium lunaria|Common Moonwort|h|0.1|||||||
Botrychium ternatum||h|0.3||||||e|2
Botrychium virginianum|Rattlesnake Fern|h|0.4||||||e|1
Bouteloua gracilis|Blue Grama|h|0.6||7|8||||3
Bowdichia virgilioides|Alcornoco|c|20|18|||||d|
Bowlesia incana|Rabbit lettuce|h|0.3|||||||4
Brachychiton populneus|Kurrajong|c|18|18|5|7|||e|3
Brachyglottis Dunedin Hybrids||s|1.5|2|||||e|
Brachyglottis greyi||s|2|2.5|7|10|||e|
Brachyglottis laxifolia||s|2|2|7|8|||e|
Brachyglottis monroi||s|1.5|1.5|7|8|||e|
Brachyglottis repanda|Bushman's Toilet Paper|s|6|6|4|5|||e|1
Brachyglottis rotundifolia||s|6||6|7|||e|
Brachyloma ciliatum|Daphne Heath|s|0.4|||||||
Bracyloma depressum||s|1.8||||||e|1
Brahea armata|Blue Hesper Palm|c|12|4|||||e|1
Brahea dulcis|Apak Palm|u|7|4|||||e|1
Brahea edulis|Guadalupe Palm|c|12|4|||||e|1
Brasenia schreberi|Water Shield|h|0.1|2|7|8||||3
Brassica balearica||h||||||||1
Brassica carinata|Abyssinian Cabbage|h|1|||||||4
Brassica cretica|Mustard|h|1|||||||2
Brassica elongata|Elongated mustard|h|0.9||6|8||||2
Brassica juncea|Brown Mustard|h|0.8|0.3|6|8|8|9||4
Brassica juncea crispifolia|Curled Mustard|h|0.3|0.3|6|8||||4
Brassica juncea foliosa|Leaf Mustard|h|0.3|0.3|6|8||||4
Brassica juncea integrifolia crispifolia|Curled Mustard|h|0.3|0.3||||||4
Brassica juncea integrifolia rugosa|Head Mustard|h|0.6|0.6||||||4
Brassica juncea integrifolia strumata|Large Petiole Mustard|h|0.8|0.8||||||4
Brassica juncea integrifolia subintegrifolia|Leaf Mustard|h|0.3|0.3||||||4
Brassica juncea multiceps|Green In The Snow|h|0.4||6|8||||4
Brassica juncea napiformis|Root Mustard|h|0.8||6|8||||4
Brassica juncea rugosa|Head Mustard|h|0.6|0.4|6|8|8|9||4
Brassica juncea strumata|Large Petiole Mustard|h|0.8||6|8||||4
Brassica juncea tsatsai multiceps|Green In The Snow|h|0.4|0.4||||||4
Brassica juncea tsatsai tumida|Swollen-Stem Mustard|h|0.8|0.4||||||4
Brassica juncea tumida|Swollen-Stem Mustard|h|0.8||6|8||||4
Brassica napus|Colza|h|1.2||5|8||||3
Brassica napus arvensis|Coleseed|h|1.2||5|8||||3
Brassica napus napobrassica|Swede|h|0.8||5|8||||4
Brassica napus napus|Rape|h|1.2||5|8||||3
Brassica napus pabularia|Rape Kale|h|1.2||5|8||||3
Brassica nigra|Black Mustard|h|1.2|0.6|6|8|7|9||3
Brassica oleracea|Wild Cabbage|h|1.2||5|8||||4
Brassica oleracea acephala|Collards|h|0.9||5|8||||4
Brassica oleracea alboglabra|Chinese Kale|h|0.5||5|8||||3
Brassica oleracea botrytis|Cauliflower|h|0.8||5|8||||4
Brassica oleracea botrytis aparagoides|Nine Star Perennial Broccoli|h|0.8||5|8||||4
Brassica oleracea capitata|Cabbage|h|0.8||5|8|7|9||4
Brassica oleracea costata|Couve Tronchuda|h|1.5||5|8||||3
Brassica oleracea gemmifera|Brussels Sprouts|h|1.2||5|8||||4
Brassica oleracea gongylodes|Kohl Rabi|h|0.5||5|8||||3
Brassica oleracea italica|Broccoli|h|0.9||5|8||||5
Brassica oleracea medullosa|Marrow-Stem Kale|h|0.9||5|8||||4
Brassica oleracea palmifolia|Jersey Kale|h|3||5|8||||3
Brassica oleracea ramosa|Perpetual Kale|h|0.9||5|8||||4
Brassica oleracea sabauda|Savoy Cabbage|h|0.8||5|8||||4
Brassica oleracea sabellica|Curly Kale|h|0.9||5|8||||4
Brassica rapa|Turnip|h|0.5||5|8||||3
Brassica rapa campestris|Wild Turnip|h|0.8||5|8||||2
Brassica rapa chinensis|Pak Choi|h|0.9||5|8||||4
Brassica rapa dichotoma|Indian Rape|h|0.9|||||||2
Brassica rapa narinosa|Chinese Savoy|h|0.9||5|8||||3
Brassica rapa nipposinica|Mizuna|h|0.3|0.5|5|8||||4
Brassica rapa oleifera|Stubble Turnip|h|0.9|||||||2
Brassica rapa parachinensis|False Pak Choi|h|0.3||5|8||||4
Brassica rapa pekinensis|Chinese Cabbage|h|0.5|||||||4
Brassica rapa perviridis|Mustard Spinach|h|0.5|0.5|5|8||||3
Brassica rapa trilocularis|Indian Colza|h|0.9|||||||2
Brassica tournefortii|Wild Turnip-Rape|h|0.6|||||||4
Brodiaea coronaria|Californian Hyacinth|t|0.3|0.1|5|7|7|8||3
Bromelia karatas|Ananas pingouin|h|3|3|||||e|3
Bromelia pinguin|Pinuela. Pinguin|h|1|1|||||e|3
Bromelia serra|Bayonet bromeliad|g|0.4|0.4|||||e|1
Bromus breviaristatus|Mountain Brome|h|0.8|||||||1
Bromus carinatus|Californian Brome|h|0.8|||||||3
Bromus inermis|Smooth Brome|h|1.2||5|5||||
Bromus japonicus|Japanese Chess|h|0.8|||||||1
Bromus mango|Mango|h|1|0.3|5|6|6|7||2
Bromus marginatus|Mountain Brome|h|1|||||||3
Bromus ramosus|Hairy Brome|h|1.5||7|8||||
Bromus rigidus|Ripgut Brome|h|1||5|6||||1
Bromus tectorum|Cheat Grass|h|1|||||||1
Bromus thominii|Soft Brome|h|0.8||5|7||||1
Brosimum alicastrum|Breadnut. Maya nut|c|30|25|||||e|3
Brosimum guianense|Bastard Breadnut|c|25|20|||||d|1
Brosimum parinarioides|Leite de amapa|c|32|22|||||e|3
Brosimum rubescens|Bloodwood Cacique|c|30|20|||||e|
Brosimum utile|Cow Tree|c|25|20|||||e|3
Broussonetia kazinoki|Kozo|u|4.5||8|8|9|9|d|3
Broussonetia papyrifera|Paper Mulberry|u|9|9|8|9|9|11|d|4
Brucea antidysenterica|Waginos|u|7|7|||||e|1
Bryonia alba|White Bryony|l|4||5|6||||1
Bryonia dioica|Red Bryony|l|3.5|3|5|6||||1
Buchanania lanzan|Almondette|c|12|10|||||e|4
Buddleia asiatica|Bai Bei Feng|s|3|3|1|4|||e|1
Buddleia davidii|Butterfly Bush|s|3|3|7|10|||d|
Buddleia globosa|Orange Ball Tree|s|5|5|6|7|||e|
Buddleia officinalis|Mi Meng Hua|s|2||12|2|||e|
Buddleia paniculata||s|6||7|7|||d|
Buglossoides arvensis|Field Gromwell|h|0.5|0.5|5|7||||1
Bulbinella hookeri|Maori Onion|t|0.7|0.3|7|8||||1
Bulbinopsis bulbosa|Golden Lily|h|0.5|0.3|6|7||||3
Bulbophyllum inconspicuum||h|||||||e|
Bulnesia arborea|Verawood|c|15|16|||||e|
Bulnesia sarmientoi|Pao Santo|c|18|18|||||d|
Bumelia lanuginosa|Chittamwood|c|15||7|8|10|10|d|2
Bumelia lycioides|Shittamwood|u|8||8|9|10|11|d|2
Bumelia tenax|Ironwood|u|8||7|7|10|10|d|2
Bunchosia armeniaca|Ameixa Do Peru|h||||||||1
Bunias erucago|Corn Rocket|h|0.6||5|8||||3
Bunias orientalis|Turkish Rocket|h|0.9|0.5|5|8||||4
Bunium bulbocastanum|Pig Nut|h|0.6|0.3|6|7||||4
Bunium ferulaceum||h|0.6|||||||2
Bunium persicum|Black Caraway|h|0.6|||||||3
Bupleurum chinense|Bei Chai Hu|h|1|0.6|7|10||||2
Bupleurum falcatum|Thorow-Wax|h|1|0.6|7|10||||2
Bupleurum fruticosum|Shrubby Hare's Ear|s|2.5|2.5|6|9|||e|
Bupleurum longiradiatum||h|1||8|10||||1
Bupleurum octoradiatum||h|0.8||9|10||||1
Bupleurum rotundifolium|Hare's Ear|h|0.4|0.4|6|7||||1
Burchardia umbellata|Milkmaids|h|0.6||5|5||||2
Burretiodendron hsienmu|Hsienmu wood|c|35|35|||||d|
Bursaria spinosa|Christmas Bush|s|4.5||8|8|||e|
Bursera simaruba|Gum Tree|c|20|16|||||d|2
Butia capitata|Jelly Palm|u|6|4|||||e|2
Butomus umbellatus|Flowering Rush|h|1|0.5|7|9|8|9||3
Buxus balearica||s|3|3|4|5|||e|
Buxus harlandii|Japanese Box|s|1||4|5|||e|
Buxus microphylla|Littleleaf boxwood|s|1|1.5|4|5|||e|
Buxus sempervirens|Box|s|5|5|4|5|||e|1
Buxus wallichiana||s|2|2|4|5|||e|
Byrsonima crassifolia|Golden Spoon|c|12|10|||||e|4
Cacalia atriplicifolia|Pale indian plantain|h|1.8||7|9||||2
Cacalia auriculata||h|1.2||8|9||||1
Cacalia delphiniifolia||h|1||8|9||||1
Cacalia farfarifolia||h|1.2||9|10||||1
Cacalia firma||h||||||||1
Cacalia hastata orientalis||h|2||9|10||||1
Cacalia hastata tanakae||h|1.8||9|10||||1
Cacalia kiusiana||h|0.8||8|10||||1
Cacalia nikomontana||h|1||8|10||||1
Cacalia peltifolia||h|1.8||9|10||||1
Cacalia pseudo-taimingasa||h||||||||1
Caesalpinia decapetala|Mysore Thorn|s|3||||||d|
Caesalpinia digyna|Teri pods|s|10|10|||||e|2
Caesalpinia echinata|Pau Brasil|c|12|12|||||e|
Caesalpinia gilliesii|Bird Of Paradise|s|5||7|8|||d|
Caesalpinia sappan|Sappanwood. Rainbow wood|u|7|7|||||e|1
Caesalpinia spinosa|Spiny Holdback|u|6|6|||||e|2
Caesia calliantha|Blue Grass Lily|h|0.3|||||||1
Caesia parviflora|Blue Grass Lily|h|0.3|||||||1
Caesia vittata|Blue Grass Lily|h|0.6|||||||1
Cajanus cajan|Pigeon Pea|s|4|4|||||e|4
Cakile edentula|Sea Rocket|h|0.6||6|8||||2
Cakile maritima|Sea Rocket|h|0.3|0.3|6|8|8|9||2
Calamintha grandiflora|Large-Flowered Calamint|h|0.6|0.5|7|9||||2
Calamintha nepeta|Lesser Calamint|h|0.6|0.8|7|9||||3
Calamintha sylvatica|Calamint|h|0.6|0.5|7|9||||3
Calamus caesius|Rotan Sega|l|100|7|||||e|2
Calamus manan|Rotan Manau|l|100|7|||||e|
Calamus ovoideus|Egg-shaped Rattan. Rotan Ovoid|l|70|6|||||e|2
Calamus radiatus|Rotan Rays. Radial Leaf Rotan|l|50|4|||||e|
Calamus rotang|Rattan|l|25|5|||||e|2
Calamus spp.|Rattan Palm|h|50|4|||||e|2
Calandrinia balonensis||h|0.1|||||||2
Calandrinia ciliata|Redmaids|h|0.2||7|9|8|10||4
Calandrinia ciliata menziesii|Redmaids|h|0.1|0.2|7|9|8|10||2
Calandrinia polyandra|Parakeelya|h|0.1||7|8||||2
Calandrinia remota||h|0.1|||||||2
Calathea allouia|Sweetcorn Root|h|2|1|||||e|4
Calceolaria arachnoidea||h|0.5||8|10||||
Calceolaria thyrsiflora||s|0.7|||||||
Calendula arvensis|Field Marigold|h|0.3||6|11||||2
Calendula officinalis|calendula|h|0.6|0.5|6|11||||3
Calicotome spinosa||s|3||5|7|||d|
Calicotome villosa||s|3||5|7|||d|
Calla palustris|Water Arum|h|0.3|0.3|6|7|8|9||2
Calliandra calothyrsus|Red Calliandra|s|6|6|||||e|
Callicarpa americana|American Beautyberry|s|1.8||6|7|||d|2
Callicarpa japonica|Beautyberry|s|2||8|8|||d|1
Callicarpa macrophylla||s|2.5||6|10|8|10|d|1
Callicarpa mollis||s|2.4||7|7|||d|1
Callicarpa pedunculata||s|3||||||d|
Callicoma serratifolia|Black Wattle|s|6||3|6|||e|
Calligonum aphyllum||s|1.2||5|5|7|7|e|2
Callirhoe digitata|Finger Poppy Mallow|h|0.9||7|8||||2
Callirhoe involucrata|Poppy Mallow|h|0.2|0.5|7|8||||3
Callirhoe leiocarpa|Tall Poppy-Mallow|h|0.9||8|8||||2
Callistemon citrinus|Crimson Bottlebrush|s|4.5|2.5|7|8|||e|2
Callitriche hermaphroditica|Water Starwort|h|0.3||5|9|||e|
Callitriche palustris|Common Waterwort|h|0.3||7|8|||e|1
Callitris columellaris|White Cypress-Pine|c|20||||||e|
Callitris endlicheri|Red Cypress-Pine|c|20||||||e|
Calluna vulgaris|Heather|s|0.6|0.5|7|10|||e|2
Calocedrus decurrens|Incense Cedar|c|15|2|5|5|||e|1
Calochortus ambiguus|Arizona or Doubting Mariposa Lily|t|0.2|||||||4
Calochortus aureus|Mariposa Lily|t|0.3||4|6||||4
Calochortus barbatus||t|0.6|0.1|4|6||||1
Calochortus clavatus|Clubhair mariposa lily|t|1||4|6||||1
Calochortus elegans|Star Tulip|t|0.2||6|6||||1
Calochortus flexuosus|Winding Mariposa Lily|t|0.3|||||||4
Calochortus gunnisonii|Mariposa Lily|t|0.3||6|7||||4
Calochortus kennedyi|Kennedy’s or Desert Mariposa Lily|t|0.3|||||||4
Calochortus luteus|Yellow Mariposa|t|0.3|0.1|4|6||||2
Calochortus macrocarpus|Sagebrush Mariposa Lily|t|0.5||4|6||||2
Calochortus nuttallii|Sego Lily|t|0.2||6|6||||5
Calochortus pulchellus|Mount Diablo Globelily|t|0.3||6|6||||2
Calochortus tolmiei|Tolmie Startulip|t|0.3||4|6||||2
Calochortus uniflorus|Large-Flowered Star Tulip|t|0.3||4|6||||1
Calochortus venustus|Butterfly Mariposa Lily|t|0.6|0.1|6|7||||2
Calophyllum brasiliense|Brazil Beauty-Leaf|c|30|20|||||e|
Calopogonium caeruleum|Wild jicama|l|5|0.3|||||e|
Calopogonium mucunoides|Calopo|l|5|0.3||||||
Calotropis gigantea|Giant Milkweed|u|5|6|||||e|2
Calotropis procera|Auricula Tree|s|4|4|||||e|1
Caltha leptosepala|Western Marsh Marigold|h|0.2|0.3|5|6||||2
Caltha leptosepala howellii||h|0.3|0.3|5|6||||2
Caltha natans|Floating marsh marigold|h|0.3||5|6||||1
Caltha palustris|Marsh Marigold|h|0.3|0.3|3|7||||2
Caltha sinogracilis||h|0.1|||||||1
Calycanthus floridus|Carolina Allspice|s|2.7|2|6|7|||d|3
Calycanthus floridus glaucus|Eastern Sweetshrub|s|3||6|7|||d|2
Calycanthus occidentalis|Californian Allspice|s|3|3|6|9|||d|3
Calypso bulbosa|Fairyslipper|h|0.1|0.1|5|6||||2
Calystegia hederacea|Japanese false bindweed|l|5||8|10||||2
Calystegia pellita||l|3||7|9||||2
Calystegia pubescens|Japanese Bindweed|l|3||7|9||||1
Calystegia sepium|Hedge Bindweed|l|3||7|9||||2
Calystegia soldanella|Sea Bindweed|l|0.6||6|8||||1
Calystegia subvolubilis||l|3||7|9||||1
Camassia cusickii|Cussick's camas|t|0.9|0.6||||||2
Camassia leichtlinii|Wild Hyacinth|t|1|0.2|6|7||||4
Camassia quamash|Quamash|t|0.3|0.2|5|6||||5
Camassia scilloides|Atlantic Camas|t|0.6||5|5||||3
Camelina microcarpa|Littlepod Falseflax|h|0.6|||||||3
Camelina rumelica|Graceful false flax|h|0.4|||||||2
Camelina sativa|Gold Of Pleasure|h|0.6|0.1|6|7||||3
Camellia biflora||s|9||4|6|||e|2
Camellia chekiangoleosa|Camellia|s|6||4|6|||e|2
Camellia gracilis|Camellia|s|4||10|1|||e|2
Camellia japonica|Camellia|s|10|8|4|6|||e|3
Camellia kissi||s|12||||||e|2
Camellia oleifera|Tea-Oil Plant|s|4|1.5|10|4|||e|2
Camellia pitardii||s|7||4|6|||e|2
Camellia polyodonta||s|4.5||4|6|||e|2
Camellia reticulata|To-tsubaki|s|10|5|3|3|||e|3
Camellia sasanqua|Camellia|s|3|1.5|10|4|||e|3
Camellia semiserrata||s|12||1|3|||e|2
Camellia sinensis|Tea Plant|s|4|2.5|3|5|||e|4
Camellia sinensis assamica|Tea Plant|s|10|8|||||e|4
Camellia yunnanensis||s|3.6||7|11|||e|2
Campanula alliariifolia|Cornish Bellflower|h|0.7|0.5|7|9|||d|3
Campanula carpatica|Tussock Bellflower|h|0.3|0.3|7|8||||3
Campanula carpatica turbinata||h|0.3|0.3|7|8||||3
Campanula cochleariifolia|Fairies Thimbles|h|0.2|0.3|7|8||||4
Campanula edulis||h|0.2|||||||2
Campanula fenestrellata|Adriatic Bellflower|h|0.2|0.5|7|9|||e|4
Campanula garganica|Adriatic Bellflower|h|0.2|0.2|6|9|||e|3
Campanula glomerata|Clustered Bellflower|h|1|0.6|6|7||||4
Campanula lactiflora|Milky Bellflower|h|1|0.8|7|8||||3
Campanula lasiocarpa|Mountain harebell|h|0.2||7|7||||2
Campanula latifolia|Large Campanula|h|1.5|0.5|7|8||||3
Campanula latiloba||h|0.9|0.5|7|9|||e|3
Campanula medium|Canterbury Bells|h|1.2|0.3|7|7|||e|2
Campanula parryi|Parry's Bellflower|h|0.3|0.5||||||2
Campanula persicifolia|Harebell|h|1|0.5|6|8|||e|4
Campanula portenschlagiana|Adria Bellflower|h|0.3|1|7|9|||e|3
Campanula poscharskyana|Trailing Bellflower|h|0.3|1|7|9|||e|4
Campanula punctata|Chinese Rampion|h|0.4|0.8|7|7||||4
Campanula pyramidalis|Chimney Bellflower|h|1.5|0.5|7|8||||3
Campanula rapunculoides|Creeping Bellflower|h|1.1|1|7|9||||3
Campanula rapunculus|Rampion|h|0.9|0.3|7|8||||4
Campanula rotundifolia|Harebell|h|0.4||7|9||||2
Campanula takesimana|Korean Bellflower|h|0.5|0.5|6|7||||4
Campanula trachelium|Nettle-leaved Bellflower|h|0.7|||||||2
Campanula versicolor|Grecian Bellflower|h|1.2|0.5|7|9||||5
Camphorosma monspeliaca||s|0.6||7|7|||e|
Campsis grandiflora|Trumpet Creeper|l|9||8|9|||d|
Campsis radicans|Trumpet Vine|l|12||8|9|||d|
Camptotheca acuminata|Happy Tree|c|20|15|||||d|
Cananga odorata|Ylang Ylang|c|20|7|||||e|2
Canarium album|Chinese White Olive|c|15|||||||2
Canarium indicum|Canarium Nut|c|35|20|||||e|4
Canarium luzonicum|Manila Elemi|c|30|20|||||e|4
Canarium ovatum|Pili Nut|c|20|18|||||e|4
Canarium schweinfurtii|African elemi|c|30|30|||||e|3
Canarium vulgare|Java Almond|c|45|30|||||d|4
Canavalia gladiata|Sword Bean|h|10|0.3||||||3
Canna edulis|Achira|h|3|1|8|10|10|10||3
Canna glauca|Louisiana Canna|h|1.5||8|10|10|10||2
Canna indica|Indian Shot|h|1.5|0.6|8|10|10|10||4
Cannabis sativa|Hemp|h|2.5|0.8|7|7||||4
Cantleya corniculata|Daru|c|30|25|||||e|1
Capparis spinosa|Caper|s|1|2|||||e|2
Capparis spinosa subsp. rupestris|Spineless Caper|s|1.2|||||||3
Capsella bursa-pastoris|Shepherd's Purse|h|0.3|0.1||||||4
Capsicum annuum|Sweet Pepper|h|1|1|7|9|8|10|e|4
Capsicum annuum var. aviculare|Cayenne Pepper|h|0.6|||||||3
Capsicum baccatum|Locoto|h|2|1|8|9||||3
Capsicum chinense|Bonnet Pepper|s|1.5|1.5|||||e|3
Capsicum frutescens|Tabasco Pepper|h|1|0.6|8|9||||3
Capsicum pubescens|Tree Pepper|h|3|2|8|9||||3
Caragana arborescens|Siberian Pea Tree|s|6|4|5|5|9|9|d|5
Caragana boisii|Siberian peatree|s|2|1.5|5|5|9|9|d|4
Caragana brevispina|Long-Stalked Pea-shrub|s|2.5|1.8|6|6|9|9|d|4
Caragana decorticans||s|5.4||6|6|||d|
Caragana frutex|Russian pea shrub|s|1.2|1.2|||||d|
Caragana fruticosa|Siberian Peashrub|s|2|2|5|5|9|9|d|3
Caragana gerardiana||s|1||5|5|||d|
Caragana jubata|Shag-Spine|s|1||4|5|||d|
Caragana microphylla|Littleleaf Peashrub|s|2|3|||||d|
Caragana pygmaea|Pygmy Peashrub|s|1.2||5|5|||d|1
Caragana sinica|Chinese Pea Shrub|s|1.5||5|6|||d|1
Carapa guianensis|Andiroba|c|35|20|||||e|
Carapichea ipecacuanha|Ipecac|s|0.5|0.5|||||e|
Cardamine amara|Large Bittercress|h|0.6||4|6||||3
Cardamine amaraeformis||h||||||||2
Cardamine bonariensis||h||||||||2
Cardamine bulbifera|Coral Root|h|0.5||4|6||||2
Cardamine bulbosa|Bulbous Bittercress|h|0.5||4|8||||2
Cardamine cordifolia|Heartleaf Bittercress|h|0.6|||||||3
Cardamine debilis|Roadside bittercress|h|0.3|||||||2
Cardamine fauriei||h|0.3||5|8||||2
Cardamine flexuosa|Wavy Bittercress|h|0.5||4|9||||2
Cardamine glacialis||h|0.3|||||||2
Cardamine heptaphylla||h|0.4|0.6|4|5||||2
Cardamine hirsuta|Hairy Bittercress|h|0.3||4|8||||3
Cardamine impatiens|Narrowleaf bittercress|h|0.6||5|8||||2
Cardamine kitaibelii||h|0.2|0.5|4|5||||2
Cardamine komarovii||h|0.3||4|8||||2
Cardamine leucantha||h|0.6||4|8||||2
Cardamine loxostemonoides|Cuckoo Flower|h|0.3|||||||1
Cardamine lyrata||h|0.5||5|6||||2
Cardamine macrophylla||h|0.3||6|6||||2
Cardamine nasturtioides||h|0.3||4|8||||2
Cardamine nipponica||h|0.1|||||||1
Cardamine oligosperma|Spring Cress|h|0.3|||||||2
Cardamine pennsylvanica|Bittercress|h|0.6||4|8||||2
Cardamine pentaphyllos||h|0.3|0.4|4|5||||2
Cardamine pratensis|Cuckoo Flower|h|0.5|0.3|4|6||||3
Cardamine prorepens||h|0.4||4|8||||2
Cardamine raphanifolia||h|0.5|||||||1
Cardamine rotundifolia|American Water Cress|h|0.3|0.5|4|8||||2
Cardamine schinziana||h|0.3||4|8||||2
Cardamine scutata||h|0.3||4|8||||2
Cardamine trifolia||h|0.2|0.5|4|6|||e|1
Cardamine violacea||h|0.3|||||||2
Cardamine yezoensis||h|0.5||4|8||||2
Cardaria draba|Hoary Cress|h|0.5||5|6||||3
Cardiocrinum cordatum||t|1.8||8|8||||2
Cardiocrinum giganteum||t|1.8|0.3|8|8||||
Cardiospermum halicacabum|Heart Seed|l|3||7|8|||d|1
Carduus cernuus||h|0.9||5|8||||1
Carduus crispus|Welted Thistle|h|0.9||5|8||||1
Carduus nutans|Musk Thistle|h|0.9||5|8||||2
Carex acutiformis|Swamp Sedge|h|0.8||6|8||||1
Carex aquatilis|Water sedge|h|1|1.5|7|7|||e|1
Carex arenaria|Sand Sedge|h|0.5|2|6|7|7|8||2
Carex brizoides||h||||||||1
Carex buxbaumii|Buxbaum's sedge|h|0.6||6|7|7|8||1
Carex dispalata||h||||||||1
Carex disticha|Tworank sedge|h|0.5||6|7|7|8||1
Carex eburnea|Bristleleaf sedge|g|0.3|0.3|||||e|
Carex elata|Tufted Sedge|h|1.2|1.5|5|6|7|8|e|2
Carex hachijoensis|Japanese sedge|g|0.3|0.3|||||e|
Carex hirta|Hammer sedge|h|0.5||5|6|6|7||1
Carex kobomugi|Japanese sedge|h|0.2|||||||1
Carex macrocephala|Largehead sedge|h|0.2||4|5|6|8||1
Carex meyeriana|Sedge|h|0.5|0.5||||||
Carex morrowii|Iwashiba|h|0.6|0.6|||||e|
Carex nebrascensis|Nebraska sedge|h|0.5||6|7||||
Carex nubigena||h||||||||1
Carex paniculata||h|1.5||5|6|6|7||1
Carex pensylvanica|Pennsylvania sedge|g|0.3|0.5|||||e|
Carex riparia|Great Pond Sedge|h|1.5|2|5|6|7|8|e|1
Carex rostrata|Beaded Sedge|h|1||6|7|7|8||1
Carex sylvatica|Wood sedge|h|0.6|0.6|||||e|
Carex utriculata|Sedge|h|1.2||||7|8||2
Carica papaya|Papaya|u|8|4|||||e|5
Carlina acanthifolia||h|0.6||6|6||||1
Carlina acaulis|Stemless Carline Thistle|h|0.2|0.3|6|6||||2
Carlina vulgaris|Carline Thistle|h|0.5||7|10||||1
Carludovica palmata|Panama Hat Plant|h|2|2|||||e|3
Carmona retusa|Fukien Tea|s|3|3|||||e|2
Carnegiea gigantea|Saguaro|c|10|||||||5
Carpesium abrotanoides||h|1||9|11||||2
Carpesium divaricatum||h|1||8|10||||1
Carpesium glossophyllum||h|0.5||8|10||||1
Carpesium triste||h|1||8|10||||1
Carpinus betulus|Hornbeam|c|25|20|4|5|||d|
Carpinus caroliniana|American Hornbeam|c|12|10|4|5|11|11|d|1
Carpinus cordata||c|15||4|4|||d|
Carpinus laxiflora||c|15||4|4|||d|
Carpobrotus acinaciformis|Hottentot Fig|h|0.1|1|5|7|8|9|e|2
Carpobrotus aequilaterus|Sea Fig|h|0.2|2|||||e|2
Carpobrotus deliciosus|Sweet Hottentot Fig|h|0.2|1|||||e|2
Carpobrotus edulis|Hottentot Fig|h|0.1|1|5|7|8|9||2
Carpobrotus glaucescens|Pigface|h|0.3|2|||||e|3
Carpobrotus modestus|Inland Pigface|h|0.2|1||||||
Carpobrotus rossii|Karkalla|h|0.2|1||||||
Carpobrotus virescens|Coastal Pigface|h|0.5|2||||||
Carthamus lanatus|Distaff Thistle|h|0.6|||||||1
Carthamus tinctorius|Safflower / Koosumbha / Hoang-tchi|h|1|0.4|8|10||||4
Carum carvi|Caraway|h|0.6|0.3|6|7|7|8||4
Carya aquatica|Water Hickory|c|20||4|5|||d|1
Carya buckleyi|Black hickory|c|10||4|5|||d|2
Carya carolinae-septentrionalis|Southern Shagbark|c|20||4|5|||d|2
Carya cathayensis|Chinese Hickory|c|18||4|5|9|10|d|3
Carya cordiformis|Bitternut|c|25|15|4|5|10|10|d|3
Carya floridana|Scrub Hickory|c|20||4|5|||d|2
Carya glabra|Sweet Pignut|c|30|20|4|5|10|10|d|3
Carya glabra megacarpa|Coastal Pignut Hickory|c|30||4|5|||d|3
Carya hybrids|Hybrid and neohybrid hickories|c|40|35|||||d|4
Carya illinoinensis|Pecan|c|50||4|5|10|10|d|4
Carya laciniosa|Shellbark Hickory|c|30||4|5|9|10|d|3
Carya myristiciformis|Nutmeg Hickory|c|30||4|5|||d|2
Carya ovalis|Sweet Pignut|c|30||4|5|||d|3
Carya ovata|Shagbark Hickory|c|30|15|6|6|10|11|d|3
Carya pallida|Sand Hickory|c|30||4|5|||d|3
Carya texana|Black Hickory|c|15||4|5|||d|2
Carya tomentosa|Mockernut|c|30||6|6|10|10|d|3
Carya x laneyi||c|20||4|5|||d|3
Caryocar brasiliense|Pequi|c|10|15|||||d|4
Caryocar nuciferum|Souari Nut. Butter Nut|c|45|30|||||e|4
Caryocar villosum|Piquia|c|30|35|||||e|3
Caryodendron orinocense|Taccy Nut|c|25|25|||||e|3
Caryota urens|Jaggary Palm|c|12|6|||||e|4
Casimiroa edulis|White Sapote|c|16|16|||||e|5
Cassia fistula|Golden Shower|c|18|16|||||d|1
Cassia grandis|Coral shower|c|25|25|||||d|1
Cassia leiandra|Marimari|c|10|10|||||d|4
Cassia sieberiana|West African Laburnum|c|15|15|||||d|1
Cassinia fulvida||s|2|2|7|8|||e|
Cassiope tetragona|White Arctic Mountain Heather|s|0.3|0.2|4|5|||e|
Cassythia glabella|Devil's Twine|l|||7|8||||
Castanea alnifolia|Bush Chinkapin|s|1||7|7|10|10|d|3
Castanea crenata|Japanese Chestnut|u|9||7|7|10|10|d|3
Castanea dentata|American Sweet Chestnut|c|30|15|7|7|10|10|d|3
Castanea henryi||c|25||7|7|10|10|d|3
Castanea mollissima|Chinese Chestnut|c|25||7|7|10|10|d|3
Castanea ozarkensis|Ozark Chinkapin|c|18||7|7|10|10|d|3
Castanea pumila|Chinquapin|s|4||7|7|10|10|d|4
Castanea pumila ashei|Chinquapin|s|5||7|7|10|10|d|4
Castanea sativa|Sweet Chestnut|c|30|15|7|7|10|10|d|5
Castanea seguinii|Chinese Chinquapin|c|10||7|7|10|10|d|3
Castanea species|Chestnut Hybrids|c|30|25|7|7|10|10|d|4
Castanea x neglecta|Chinknut|s|4|4|7|7|10|10|d|3
Castanopsis acuminatissima|Castanopsis chestnut|c|25|25|||||e|3
Castanopsis cuspidata|Japanese Chinquapin|c|25|10|||||e|2
Castanopsis delavayi||c|15||4|5|10|11|e|2
Castanopsis hystrix||c|30||5|6|10|11|e|2
Castanopsis inermis|Braided Chestnut|c|20|20|||||e|3
Castanopsis javanica|Spiny oak|c|25|25|||||e|2
Castanopsis orthacantha||c|20||5|6|10|11|e|2
Castanopsis sclerophylla||u|||||||e|2
Castanopsis tibetana||u|||5|6|10|11|e|2
Castanopsis tribuloides||u|8||5|6|10|11|e|2
Castanospermum australe|Moreton Bay Chestnut|c|25|20|9|10|||e|4
Castilla elastica|Panama Rubber Tree. Mastate blanco|c|40|35|||||d|2
Castilla ulei|Caucho Negro|c|30|30|||||d|2
Castilleja linariaefolia|Wyoming Indian Paintbrush|h|0.6|||||||1
Castilleja lineata|Marsh-Meadow Paintbrush|h|0.6|||||||1
Castilleja miniata|Giant Red Paintbrush|h|0.8|||||||1
Castilleja sessiliflora|Downy Paintedcup|h|0.3|||||||1
Casuarina cristata|Belah|c|12||||||e|
Casuarina cunninghamiana|River She-Oak|c|18||5|6|||e|
Casuarina equisetifolia|She Oak|c|30|20|||||e|1
Casuarina glauca|Swamp Oak|c|18||||||e|1
Casuarina littoralis|She Oak|u|8|8|||||e|
Casuarina oligodon|She-oak|c|25|25|||||e|
Casuarina torulosa|Forest Oak|c|15||||||e|
Casuarina verticillata|Drooping she-oak|c|10||||||e|
Catabrosa aquatica|Water WhirlGrass|h|0.7||6|8||||1
Catalpa bignonioides|Indian Bean Tree|c|15|12|6|7|||d|
Catalpa bungei||c|10||7|8|||d|
Catalpa ovata|Chinese Catalpa|c|10||7|8|10|10|d|1
Catalpa speciosa|Shawnee Wood|c|15|15|5|6|||d|
Catharanthus roseus|Madagascar Periwinkle|h|0.7|0.7|||||e|1
Caucalis platycarpos|Small Bur-Parsley|h|0.3||6|7||||2
Caulanthus glaucus|Glaucous wild cabbage|h|0.6|||||||1
Caulophyllum robustum|Papoose Root|h|0.3||4|4||||2
Caulophyllum thalictroides|Papoose Root|h|0.5|1|4|4||||1
Cautleya spicata||h|1|||||||2
Cavendishia alatum||h||||||||1
Ceanothus americanus|New Jersey Tea|s|1.2|1|6|8|||d|3
Ceanothus arboreus|Catalina Mountain Lilac|s|7||4|8|||e|
Ceanothus cuneatus|Buckbrush|s|1.8||5|5|8|10|e|2
Ceanothus divergens|Cropleaf Ceanothus|s|1.5|2.5|4|5|||e|
Ceanothus fendleri|Fendler's Ceanothus|s|2||6|8|8|10|d|2
Ceanothus impressus|Santa Barbara Ceanothus|s|1.5|1.5|4|5|||e|
Ceanothus integerrimus|Deer Brush|s|3||6|6|8|10|d|2
Ceanothus maritimus|Maritime Ceanothus|s|1||4|5|||e|
Ceanothus ovatus|Smaller Red-Root|s|1||6|7|||d|2
Ceanothus prostratus|Squaw Carpet|s|0.1|1.5|4|5|||e|
Ceanothus purpureus|Hollyleaf Ceanothus|s|2||4|6|||e|
Ceanothus sanguineus|Oregon Tea Tree|s|2||5|6|||d|2
Ceanothus species|California lilacs|s|2||8|10|||e|
Ceanothus thyrsiflorus|Blue Brush|s|4.5|4.5|5|6|||e|
Ceanothus velutinus|Snowbrush|s|2||6|7|||e|2
Cecropia peltata|Trumpet Tree|c|20|18|||||e|3
Cedrela fissilis|Cedro|c|25|20|||||d|
Cedrela odorata|Cedar Wood|c|30|30|||||d|1
Cedrelopsis grevei|Katrafay|c|22|20|||||d|2
Cedronella canariensis|Balm Of Gilead|h|1.5|1|7|7||||2
Cedrus atlantica|Atlas Deodar|c|25|10|9|9|||e|
Cedrus deodara|Deodar|c|33|10|10|11|||e|
Cedrus libani|Cedar Of Lebanon|c|30|15|10|11|||e|1
Ceiba aesculifolia|Pochote|c|25|20|||||d|2
Ceiba pentandra|Kapok Tree|c|50|30|||||d|3
Celastrus angulatus||l|7.3|10|7|8|||d|
Celastrus dependens||l|||||||d|1
Celastrus flagellaris||l|7.5||6|6|||d|1
Celastrus orbiculatus|Oriental Bittersweet|l|12|12|7|8|||d|1
Celastrus scandens|Climbing Bittersweet|l|8||7|8|||d|2
Celosia argentea cristata|Lagos Spinach|h|0.5|0.5||||||4
Celtis australis|Nettle Tree|c|20|10|4|4|10|10|d|3
Celtis boninensis||u|||||||d|2
Celtis bungeana|Bunge's hackberry|c|10||4|4|10|10|d|2
Celtis caucasica|Caucasian hackberry|c|20||4|4|10|10|d|2
Celtis glycycarpa||u|||||||d|2
Celtis iguanaea|Desert Hackberry|s|3|||||||4
Celtis jessoensis||c|15||4|4|10|10|d|2
Celtis koraiensis||c|12||4|4|10|10|d|2
Celtis laevigata|Netleaf hackberry|u|5||4|4|10|10|d|3
Celtis laveillei||u|||||||d|2
Celtis lindheimeri|Palo Blanco|c|10||4|4|10|10|d|2
Celtis occidentalis|Hackberry|c|20|20|5|5|10|10|d|3
Celtis pallida|Desert Hackberry|u|5.5||4|4|10|10|e|2
Celtis reticulata|Paloblanco|c|12||4|4|10|10|d|2
Celtis sinensis|Chinese hackberry|c|10|10|4|4|10|10|d|2
Celtis tenuifolia|Small Hackberry|u|4.5||4|4|10|10|d|2
Celtis tetrandra||c|20||4|4|10|10|d|2
Celtis tournefortii|Oriental hackberry|u|8||4|4|10|10|d|2
Centaurea acaulis||h||||||||
Centaurea calcitrapa|Common Star Thistle|h|0.6||7|9||||1
Centaurea chamaerhaponticum||h||||||||2
Centaurea cyanus|Cornflower|h|1|0.3|6|8||||2
Centaurea depressa|Iranian knapweed|h|0.3||7|8||||2
Centaurea iberica|Iberian Star Thistle|h|0.9||7|8||||1
Centaurea jacea|Brown Knapweed|h|0.6||8|9||||1
Centaurea melitensis|Maltese Star Thistle|h|0.5||7|9||||
Centaurea montana|Mountain Cornflower|h|0.5|1|5|8||||
Centaurea nigra|Black Knapweed|h|0.6||6|9||||1
Centaurea raphanina||h||||||||1
Centaurea scabiosa|Greater Knapweed|h|0.9||7|9||||
Centaurea solstitialis|St. Barnaby's Thistle|h|0.6||7|9||||1
Centaurium erythraea|Centaury - Feverwort|h|0.3|0.2|6|10||||1
Centaurium spicatum|Spiked centaury|h|0.6|||||||
Centella asiatica|Gotu Kola|h|0.2|1|7|8|||e|2
Centipeda minima|Spreading Sneeze Weed|h|0.1|0.5||||||
Centranthus macrosiphon||h|0.6||7|7||||2
Centranthus ruber|Red Valerian|h|0.9|0.6|6|8||||2
Centrolobium microchaete|Yellow tarara|c|20|15|||||d|
Centrolobium sclerophyllum|Hard leaved tarara|c|20|15|||||d|
Centrosema pubescens|Centro|l|0.5|0.5|||||e|
Centrosema virginianum|Butterfly Pea|h|2||7|8||||
Cephalanthus occidentalis|Button Bush|s|7||8|8|||d|
Cephalaria syriaca|Makhobeli|h||||||||2
Cephalostachyum pergracile|Tinwa Bamboo|s|10|6|||||e|3
Cephalotaxus fortunei|Chinese Plum Yew|s|6||4|5|10|11|e|5
Cephalotaxus harringtonia|Japanese Plum Yew|s|5|3|4|5|10|11|e|5
Cephalotaxus harringtonia drupacea|Japanese Plum Yew|s|5|3|4|5|10|11|e|5
Cephalotaxus harringtonia koreana|Korean Plum Yew|s|1.5|3|4|5|10|11|e|5
Cephalotaxus harringtonia nana|Japanese Plum Yew|s|2|3|4|5|10|11|e|5
Cephalotaxus lanceolata|Yunnan Plum Yew|s|8||4|5|10|11|e|4
Cephalotaxus oliveri||s|3||4|5|10|11|e|3
Cephalotaxus sinensis|Chinese Plum Yew|s|5||4|5|10|11|e|4
Cephalotaxus wilsoniana||c|10||4|5|10|11|e|4
Cerastium arvense|Field Mouse-Ear Chickweed|h|0.2|1|4|8||||
Cerastium fontanum|Chickweed|h|0.3||4|6||||2
Cerastium furcatum||h|0.5||5|8||||2
Cerastium holosteoides|Common Mouse-Ear Chickweed|h|0.2||4|9||||2
Cerastium semidecandrum|Little Mouse-Ear Chickweed|h|0.2||4|5||||2
Cerastium viscosum|sticky chickweed|h|0.3|||||||2
Ceratonia siliqua|Carob|c|15||8|10|||e|3
Ceratophyllum demersum|Hornwort|h|1||7|9||||1
Ceratostigma plumbaginoides|Blue leadwood|h|0.4|0.5|8|10||||
Ceratostigma willmottianum|Chinese Plumbago|s|1|1|7|9|||d|
Cercidiphyllum japonicum|Katsura Tree|c|30|15|4|4|||d|
Cercidium microphyllum|Paloverde. Foothill palo verde. Small-leaved palo verde|u|4|6|||||d|3
Cercis canadensis|Redbud|c|12|10|5|6|10|10|d|3
Cercis chinensis|Chinese Redbud|c|15||5|5|||d|1
Cercis occidentalis|Western Redbud|s|4||4|5|||d|3
Cercis siliquastrum|Judas Tree|c|12|10|5|5|9|9|d|4
Cercocarpus ledifolius|Mountain Mahogany|u|8||||||e|1
Cercocarpus montanus|Mountain Mahogany|s|4||5|6|||e|
Cereus hildmannianus|Hildmania cactus|u|9|4.5|||||e|3
Cereus repandus|Peruvian apple cactus|c|10|0.2|||||e|3
Ceroxylon alpinum|Wax Palm|c|20|4|||||e|1
Ceroxylon quindiuense|Wax Palm|c|20|4|||||e|1
Ceroxylon utile|Wax Palm|c|20|4|||||e|1
Cetraria islandica|Iceland Moss|h|0.1|0.5||||||3
Chaenactis douglasii|Morning Brides|h|0.4||7|8||||
Chaenomeles cathayensis|Chinese Quince|s|3|3|4|4|10|10|d|4
Chaenomeles japonica|Dwarf Quince|s|1|2|4|4|11|1|d|3
Chaenomeles speciosa|Japanese Quince|s|3|5|2|6|10|10|d|3
Chaenomeles x californica|California Quince|s|1.8|1.8|||||d|3
Chaenomeles x superba|Dwarf Quince|s|1|2|2|6|10|10|d|3
Chaerophyllum bulbosum|Turnip-Rooted Chervil|h|1.2|||||||3
Chaerophyllum tuberosum|Sham|h||||||||1
Chaerophyllum villosum||h|0.3|0.2|7|8||||1
Chamaecrista fasciculata|Golden Cassia|h|1||8|10||||
Chamaecrista nigricans|Diola|h|1.5|1.5||||||1
Chamaecrista rotundifolia|Round-leaf cassia|s|1|1|||||e|
Chamaecyparis lawsoniana|Lawson Cypress|c|25|4|3|4|||e|
Chamaecyparis nootkatensis|Nootka Cypress|c|15|6|3|4|||e|
Chamaecyparis obtusa|Japanese cypress|c|40|25|||||e|
Chamaecyparis pisifera|Sawara cypress|c|40|25|||||e|
Chamaecyparis thyoides|White Cypress|c|10|3|3|4|||e|
Chamaecytisus albus|White Broom|s|1|||||||
Chamaecytisus hirsutus|Hairy Broom|s|1|||||||
Chamaecytisus proliferus|Tagasaste. Tree lucerne.|s|4|4|||||e|
Chamaedaphne calyculata|Leather Leaf|s|0.8|1|4|6|||e|1
Chamaedorea tepejilote|Pacaya Palm|u|7|5|||||e|4
Chamaelirium luteum|Blazing Star - Unicorn Root - Devil's Bit|h|0.5|0.3|5|6||||
Chamaemelum nobile|Chamomile|h|0.2|0.3|6|7|||e|2
Chamaerops humilis|Dwarf Fan Palm|u|1.5|1.5|4|6|||e|2
Chamaesaracha coronopus|Greenleaf Five Eyes|h|0.3|||||||1
Chasmanthium latifolium|Indian Woodoats|h|1|||||||1
Cheilanthes pteridioides|Ressurection Fern|h|0.2||||||e|1
Chelidonium majus|Greater Celandine|h|0.5|0.4|5|8||||1
Chelone glabra|Balmony|h|1|0.5|7|9||||
Chenopodium acuminatum||h|0.6||7|10|8|10||2
Chenopodium album|Fat Hen|h|0.9|0.2|7|10|8|10||3
Chenopodium ambrosioides|Mexican Tea. Epazote.|h|1|0.7|7|10|8|10||2
Chenopodium ambrosioides anthelminticum|Wormseed|h|1|0.7|7|10|8|10||2
Chenopodium auricomum|Queensland Bluebush|h|1.8||7|10|8|10||2
Chenopodium berlandieri|Pitseed goosefoot|h|1.2||7|10|8|10||2
Chenopodium bonus-henricus|Good King Henry|h|0.3|0.3|5|7|6|8||4
Chenopodium botrys|Jerusalem oak leaf goosefoot|h|0.6||7|10|8|10||2
Chenopodium bushianum|Bush's goosefoot|h|0.6||9|10|10|11||2
Chenopodium californicum|California Goosefoot|h|0.6||7|10|8|10||2
Chenopodium canihua||h||||||||2
Chenopodium capitatum|Strawberry Blite|h|0.6||7|8|8|9||3
Chenopodium cristatum|Crested Goosefoot|h|0.6||7|10|8|10||2
Chenopodium ficifolium|Fig-Leaved Goosefoot|h|0.9||7|9|8|10||2
Chenopodium foliosum|Leafy goosefoot|h|0.6||7|10|8|10||3
Chenopodium fremontii|Fremont's goosefoot|h|0.6||||9|11||4
Chenopodium giganteum|Tree Spinach|h|2.4||7|9|8|10||3
Chenopodium glaucum|Oak-Leaved Goosefoot|h|0.3||6|9|8|10||2
Chenopodium graveolens|Foetid Goosefoot|h|0.4||7|10|8|10||1
Chenopodium hybridum||h|1.5||7|10|8|10||2
Chenopodium incanum|Mealy Goosefoot|h|0.5||7|10|8|10||3
Chenopodium leptophyllum|Slimleaf goosefoot|h|0.6||7|10|8|10||3
Chenopodium murale|Nettleleaf Goosefoot|h|0.6||7|10|8|10||2
Chenopodium nevadense|Nevada Goosefoot|h|0.6|||||||4
Chenopodium nuttalliae|Huauzontle|h|0.6||7|10|8|10||4
Chenopodium opulifolium|Seaport goosefoot|h|0.8||8|10||||2
Chenopodium overi|Over's goosefoot|h|0.8||7|10|8|10||2
Chenopodium pallidicaule|Cañihua|h|0.6||7|10|8|10||3
Chenopodium polyspermum|All-Seed|h|0.9||7|10|8|10||2
Chenopodium pratericola|Desert Goosefoot|h|0.7||7|10||||3
Chenopodium quinoa|Quinoa|h|1.5|0.3|7|8|8|9||5
Chenopodium rubrum|Red Goosefoot|h|0.6||7|10|8|10||3
Chenopodium schraderianum||h|1.2||7|10|8|10||2
Chenopodium simplex|Mapleleaf goosefoot|h|1.2||7|10|8|10||2
Chenopodium spp.|Perennial quinoa|h|2|0.3||||||5
Chenopodium stenophyllum||h||||||||2
Chenopodium suecicum||h||||||||2
Chenopodium urbicum|City goosefoot|h|0.6||8|9|8|10||2
Chenopodium virgatum||h|0.6||7|10|8|10||2
Chenopodium viride|White Goosefoot|h|0.9||7|10|8|10||2
Chenopodium vulvaria|Stinking Goosefoot. Arrach - Wormseed|h|0.3||7|9|8|10||2
Chenopodium watsonii|Watson’s Goosefoot|h|0.6|||||||3
Chesneya nubigena||h||||||||1
Chiliadenus glutinosus|Rock tea|h|0.4|||||||2
Chiliotrichum diffusum||s|1||5|7|||e|
Chilopsis linearis|Desert Willow|s|9||6|6|||d|2
Chimaphila maculata|Spotted Wintergreen|s|0.3|0.5|6|8|||e|1
Chimaphila umbellata|Pipsissewa|s|0.4|0.5|7|8|||e|2
Chimaphila umbellata ssp. acuta|Pipsissewa|s|0.3|||||||2
Chimaphila umbellata ssp. occidentalis|Pipsissewa|s|0.3|||||||2
Chimonanthus praecox|Winter Sweet|s|3|3|11|3|||d|2
Chimonobambusa marmorea|Kan-Chiku|s|1.5||||||e|1
Chimonobambusa pachystachys|Thorny Bamboo|s|5||||||e|1
Chimonobambusa purpurea||s|5||||||e|1
Chimonobambusa quadrangularis|Square Bamboo|s|3||||||e|2
Chimonobambusa szechuanensis||s|5||||||e|1
Chiococca alba|West Indian Snow Berry|s|6|7|||||e|
Chionanthus virginicus|Fringe Tree|s|5|3|6|6|10|10|d|1
Chionographis japonica||h|0.3||4|5||||1
Chloracantha spinosa|Spiny Aster|s|2|||||||2
Chloranthus japonicus||h|0.3||5|6||||
Chlorocardium rodiei|Greenheart|c|30|20|||||e|
Chlorogalum parviflorum|Smallflower Soapplant|t|0.6|0.2|5|6||||2
Chlorogalum pomeridianum|Soap Lily|t|2|0.3|5|6||||3
Chloroxylon swietenia|East Indian Satinwood|c|18|18|||||d|
Choisya ternata|Mexican Orange Flower|s|3|3|4|8|||e|
Chondrilla ambigua|Chondrilla|h|0.5|0.5|||||e|
Chondrilla chondrilloides||h|0.3|||||||1
Chondrilla juncea|Naked Weed|h|1||7|9||||3
Chorispora sabulosa||h|0.1||6|7|6|7||1
Chorispora tenella|Musk Mustard|h|0.2||7|7||||2
Chrozophora obliqua|Dyer's croton|h||||||||1
Chrozophora tinctoria|Dyer's Croton|h||||||||1
Chrysanthemum carinatum|Tricolor Chrysanthemum|h|0.6||7|9||||2
Chrysanthemum coronarium|Chop-Suey Greens|h|1.2||7|9||||3
Chrysanthemum coronarium spatiosum|Chop-Suey Greens|h|1.2||7|9||||3
Chrysanthemum marshallii||h||||||||
Chrysanthemum segetum|Corn Marigold|h|0.5||6|8||||1
Chrysobalanus icaco|Coco Plum|u|6|8|||||e|4
Chrysogonum virginianum|Golden-knee|g|0.2|0.4|||||e|
Chrysolepis chrysophylla|Golden Chinquapin|c|20||7|7|||e|2
Chrysolepis sempervirens|Dwarf Golden Chinquapin|s|3|5|7|7|||e|2
Chrysophyllum cainito|Star Apple|c|25|20|||||e|4
Chrysopogon zizanioides|Vetiver|h|1.8|1.8|||||e|2
Chrysosplenium alternifolium|Golden Saxifrage|h|0.3|0.5|4|7||||2
Chrysosplenium americanum|Water Mat|h|0.1|0.5|4|5||||1
Chrysosplenium carnosum||h|0.1|1|7|8||||
Chrysosplenium oppositifolium|Golden Saxifrage|h|0.2|0.5|4|7||||2
Chrysothamnus graveolens|Rubber Rabbitbrush|s|2.5||9|10|||e|
Chrysothamnus nauseosus|Rubber Rabbitbrush|s|2||9|10|||e|1
Chrysothamnus viscidiflorus|Green Rabbitbrush|s|1||7|9|||d|1
Chukrasia tabularis|Chickrassy|c|30|30|||||d|1
Chusquea culeou|Culeu|s|5|2.5|||||e|2
Chusquea quila|Argentinian quila|s|5|2.5|||||e|2
Chylismia claviformis|Brown eyes|h|0.5|||||||1
Cibotium barometz|Scythian Lamb|h|||||||e|1
Cicer arietinum|Chick Pea|h|0.6||6|7|8|9||4
Cicer microphyllum||h|0.2|||||||2
Cicerbita alpina|Blue Sow Thistle|h|1|0.3|7|9||||2
Cichorium endivia|Endive|h|1|0.3|7|7||||3
Cichorium intybus|Chicory|h|1.5|0.5|7|10||||4
Cichorium pumilum|Dwarf Chicory|h|0.4|||||||2
Cichorium spinosum||h|0.2||7|8||||2
Cicuta virosa|Cowbane|h|1.2||7|8||||1
Ciliosemina pedunculata|Ciliosemina|s|3|3|||||e|
Cimicifuga dahurica|Xing An Sheng Ma|h|1.5|0.8|8|9||||1
Cimicifuga foetida|Foetid Bugbane|h|1.5|0.6|7|8||||1
Cimicifuga heracleifolia|Komarov's Bugbane|h|1|0.6|8|9||||
Cimicifuga racemosa (Actaea racemosa)|Black Cohosh|h|1.5|0.6|7|10||||1
Cimicifuga simplex||h|1.5|0.6|10|10||||1
Cinchona calisaya|Peruvian Bark|u|6|6|||||e|2
Cinchona micrantha|Huannco|u|8|8|||||e|2
Cinchona officinalis|Lojabark|u|8|8|||||e|2
Cinchona pubescens|Quinine tree|c|15|15|||||e|2
Cinna latifolia|Sweet Reed Grass|h|1.5|||||||1
Cinnamomum camphora|Camphor|u|6|6|3|6|||e|2
Cinnamomum loureiroi|Saigon Cinnamon|c|18|15|||||e|4
Cinnamomum verum|Cinnamon|c|10|10|||||e|4
Circaea lutetiana|Enchanter's Nightshade|h|0.7||6|8||||
Cirsium acaulon|Stemless Thistle|h|0.3||7|9||||
Cirsium amplexifolium|Dakiba-Hime-Azami|h|1.5||7|10||||1
Cirsium arizonicum|Arizona thistle|h|1|||||||3
Cirsium arvense|Creeping Thistle|h|0.9|1|7|9||||2
Cirsium brevicaule||h|1|||||||1
Cirsium brevistylum|Indian Thistle|h|1.8|||||||3
Cirsium buergeri||h|1.8||9|11||||1
Cirsium chinense||h|0.8||6|10||||1
Cirsium coreanum||h||||||||1
Cirsium dipsacolepis||h|1||9|11||||1
Cirsium drummondii|Dwarf thistle|h|0.4|||||||3
Cirsium eatoni|Eaton's Thistle|h|0.5|||||||1
Cirsium edule|Edible Thistle|h|2||7|8||||3
Cirsium eriophorum|Wooly Thistle|h|1.5||7|9||||2
Cirsium foliosum|Elk thistle|h|0.6||7|8||||3
Cirsium hookerianum|White Thistle|h|1.5|||||||2
Cirsium japonicum|No-Azami|h|0.9||8|9||||2
Cirsium kamtschaticum|Kamchatka thistle|h|1.8||7|9||||1
Cirsium lepskyle||h||||||||1
Cirsium lineare||h|1||9|10||||1
Cirsium maackii||h|1||6|9||||1
Cirsium maritimum||h|0.4||8|10||||1
Cirsium neomexicanum|New Mexico thistle|h|1|||||||3
Cirsium nipponicum||h|1.5||8|10||||1
Cirsium occidentale|Cobwebby Thistle|h|1|||||||2
Cirsium ochrocentrum|Yellow Spined Thistle|h|1|||||||3
Cirsium oleraceum|Cabbage Thistle|h|1.2||7|9||||2
Cirsium oligophyllum||h|1||8|10||||2
Cirsium pallidum|Pale Thistle|h|1|||||||2
Cirsium palustre|Marsh Thistle|h|1.5|0.4|7|9||||2
Cirsium pectinellum||h|1.5||7|8||||1
Cirsium pendulum||h|1.8||6|9||||1
Cirsium purpuratum||h|1||8|10||||1
Cirsium scariosum|Meadow Thistle|h|1|||||||3
Cirsium schantarense||h|1||6|9||||1
Cirsium scopulorum|Mountain thistle|h|0.6|||||||2
Cirsium serratuloides||h|1.2||7|10||||1
Cirsium setosum||h|0.5|||||||1
Cirsium sieboldii||h|0.9||8|10||||1
Cirsium spicatum||h|1.8||9|10||||3
Cirsium spinosum||h|0.3||9|10||||1
Cirsium suffultum|Tsukushi-Azami|h|1|||||||1
Cirsium tuberosum|Tuberous Thistle|h|0.6||6|8||||3
Cirsium undulatum|Wavy-Leaved Thistle|h|0.6|||||||3
Cirsium verutum||h|1.5||7|9|7|9||1
Cirsium virginianum|Virginia thistle|h|1.2|||||||1
Cirsium vulgare|Common Thistle|h|2|||||||3
Cirsium yezoense||h|2||9|10||||1
Cissus quadrangularis|Veldt Grape|l|5|0.5|||||e|2
Cistanthe monandra|Common Pussypaws|h|0.2|||||||2
Cistus albidus|Rock Rose|s|1|1|6|6|||e|1
Cistus creticus|Rock Rose|s|1|1|6|6|||e|2
Cistus ladanifer|Labdanum|s|1.5|1|6|6|8|8|e|2
Cistus salviifolius|Rock Rose|s|0.6|0.8|6|6|||e|1
Citrofortunella floridana|Limequat|u|3||||||e|2
Citrofortunella microcarpa|Calamondin Orange|u|5||||||e|3
Citrofortunella swinglei|Limequat|u|||||||e|2
Citroncirus|Citrumelo|s|3||||||e|2
Citroncirus webberi|Citrange|u|||||||e|2
Citropsis gilletiana|Gillet's cherry-orange|u|9|9|||||e|
Citrullus colocynthis|Perennial egusi|h|3|0.3|||||e|3
Citrullus lanatus|Water Melon|h|0.5|2|7|8||||4
Citrus aurantiifolia|Lime|u|6|4|||||e|4
Citrus aurantium|Bitter Orange|u|9|6|4|6|||e|3
Citrus hystrix|Kaffir Lime|s|6|3|||||e|3
Citrus ichangensis|Ichang Papeda|s|4.5||||||e|2
Citrus latifolia|Citrus Tahitian Lime|u|5|5|||||e|4
Citrus limon|Lemon|s|3|1|||||e|4
Citrus medica|Citron|s|4|||||||3
Citrus reticulata|Mandarin|u|4.5|3|||||e|3
Citrus sinensis|Sweet Orange|u|9||||||e|4
Citrus x junos|Yuzu|u|4|||||||3
Citrus x meyeri|Lemon|s|3|1|||||e|3
Citrus x paradisi|Grapefruit|u|7|7|||||e|4
Cladium mariscus|Saw Grass|h|3|3|7|8||||1
Cladrastis lutea|Yellow Wood|c|15|8|6|6|||d|
Clappertonia ficifolia|Bolo Bolo|s|2.5|1.5|||||e|
Clarisia racemosa|Tulpay|c|25|20|||||d|1
Clarkia biloba|Twolobe clarkia|h|0.9|||||||1
Clarkia pulchella|Pinkfairies|h|0.5||6|10|8|10||1
Clarkia purpurea|Winecup clarkia|h|0.6|||||||1
Clarkia unguiculata|Elegant Fairyfan|h|0.6||6|10|8|10||1
Claytonia acutifolia|Bering Sea Spring Beauty|h|0.2||5|7||||3
Claytonia caroliniana|Broad-Leaved Spring Beauty|h|0.1||3|3||||3
Claytonia exigua|Pale Spring Beauty|h|0.1||2|4||||2
Claytonia lanceolata|Lanceleaf Spring Beauty|h|0.2||3|3||||3
Claytonia megarhiza|Alpine Spring Beauty|h|0.3|0.1|4|7|||e|3
Claytonia parviflora ssp. parviflora|Indian Lettuce|h|0.3|||||||4
Claytonia perfoliata|Miner's Lettuce|h|0.2||5|7||||4
Claytonia perfoliata ssp. perfoliata|Miner’s lettuce|h|0.3|||||||4
Claytonia rosea|Rosy Springbeauty|h|0.2|||||||3
Claytonia rubra|Redstem Springbeauty|h|0.1|||||||3
Claytonia scammaniana|Scamman's Claytonia|h|0.2||4|6||||2
Claytonia sibirica|Pink Purslane|h|0.2||4|7|||e|4
Claytonia tuberosa|Tuberous Spring Beauty|h|0.2||4|7||||3
Claytonia umbellata|Great Basin Spring Beauty|h|0.2||4|7||||2
Claytonia virginica|Spring Beauty|h|0.2|0.2|3|4||||3
Clematis alternata||l|4||6|7|||d|
Clematis apiifolia||l|5|5|9|10|||d|1
Clematis barbellata||l|4||5|8|||d|
Clematis brachyura||l|1||6|8|||d|1
Clematis buchananiana||l|6||7|11|||d|1
Clematis chinensis|Wei Ling Xian|l|5|5|9|10|||d|1
Clematis columbiana|Rock Clematis|l|3||6|7|||d|
Clematis connata||l|7||8|10|||d|
Clematis douglasii|Hairy Clematis|h|0.6|0.6|5|6|||d|
Clematis flammula|Fragrant Virgin's Bower|l|4|4|8|10|||d|1
Clematis ianthina||l|4||7|9|||d|1
Clematis ligusticifolia|White Clematis|l|5||8|9|||d|
Clematis mandschurica||h|1.2||6|8||||
Clematis microphylla|Headachevine|l|3||||||d|
Clematis orientalis|Oriental virginsbower|l|4||8|9|||d|
Clematis patens||l|4||5|7|||d|1
Clematis pierotii||l|3||||||d|1
Clematis recta|Ground virginsbower|l|1.5|0.6|7|8||||1
Clematis serratifolia||l|3||8|10|||d|1
Clematis terniflora|Sennin-So|l|5||9|10||||1
Clematis tibetana||l|4||8|9|||d|
Clematis trichotoma||l|5||6|7|||d|1
Clematis vitalba|Traveller's Joy|l|15|15|7|9|||d|1
Cleome gynandra|African Spider Flower|h|1.3||7|8||||
Cleome lutea|Yellow Spiderflower|h|1.2||7|8||||2
Cleome monophylla||h|0.5|||||||2
Cleome ornithopodioides|Bird spiderflower|h|0.3|||||||1
Cleome serrulata|Rocky Mountain Beeplant|h|1||7|8||||3
Cleome viscosa|Tickweed|h|1.5|||||||2
Cleomella plocasperma|Twisted cleomella|h|0.3|||||||3
Clerodendrum bungei|Glory Flower|s|2|2|8|9|||d|
Clerodendrum cyrtophyllum||s|3||||||d|1
Clerodendrum japonicum|Japanese glorybower|s|2.5||7|10|||d|1
Clerodendrum kwangtungense||s|3||||||d|1
Clerodendrum trichotomum|Chou Wu Tong|u|6|3|8|10|||d|1
Clethra alnifolia|Sweet Pepper Bush|s|2.5|2.5|8|9|||d|
Clethra barbinervis||s|3|3|7|9|||d|1
Cliftonia monophylla|Ironwood|s|4||4|5|||e|
Clinopodium chinense||h|0.5||8|9||||2
Clinopodium glabellum|Glade calamint|h|0.6|1.5|||||e|
Clinopodium umbrosum||h|0.6||8|10||||
Clinopodium vulgare|Wild Basil|h|0.5|0.5|7|9||||2
Clintonia borealis|Bluebeard|h|0.3|0.3|5|5||||2
Clintonia udensis||h|0.3|0.6|7|8||||2
Clintonia umbellulata|Speckled Wood Lily|h|0.2|0.2|5|5||||2
Clitoria mariana|Atlantic Pigeonwings|l|0.8|0.8||||||
Clitoria ternatea|Butterfly pea|l|3|0.2|||||d|3
Cneorum tricoccon|Spurge Olive|s|0.6||6|7|||e|
Cnicus benedictus|Blessed Thistle|h|0.6||5|9||||2
Cnidium japonicum||h|0.2||8|10||||1
Cnidium monnieri|She Chuang Zi|h|0.5||5|7||||1
Cnidium officinale||h|0.5||8|8||||1
Cnidoscolus aconitifolius|Tree Spinach|s|5|4|||||e|4
Cnidoscolus elasticus|Highland chilte|s|1|1|||||e|
Coccinia grandis|Ivy Gourd|h|3||8|9||||2
Cocculus orbiculatus|Queen coralbead|l|4||8|8|||d|1
Cochlearia anglica|Long Leaved Scurvy Grass|h|0.3||4|7||||1
Cochlearia danica|Danish Scurvy Grass|h|0.2||5|6||||1
Cochlearia macrocarpa||h||||||||1
Cochlearia oblongifolia||h|0.2|||||||1
Cochlearia officinalis|Scurvy Grass|h|0.3||5|8||||1
Cochlearia scotica||h|0.3||5|8||||1
Cochlospermum palmatifidum|Arizona Yellowshow|h|0.6|||||||4
Cocos nucifera|Coconut Palm|c|25|7|||||e|5
Codonopsis javanica||l||||||||
Codonopsis lanceolata|Todok|l|1.5||8|9||||2
Codonopsis nervosa||h||||||||
Codonopsis ovata||h|0.4|0.4|6|8||||2
Codonopsis pilosula|Dang Shen|l|1.7||6|8||||2
Codonopsis tangshen|Chuan Dang|l|3||6|8||||
Codonopsis tubulosa||l|1.5||6|8||||
Codonopsis ussuriensis||h|0.3|3|6|10||||2
Coelopleurum gmelini||h|1|||||||2
Coelopleurum lucidum||h|1.2|||||||2
Coffea arabica|Coffee Arabica|s|6|3|||||e|3
Coix lacryma-jobi|Job's Tears|h|1|0.2|7|10|9|11||3
Cola acuminata|Cola Nut|c|20|20|||||e|3
Cola nitida|Cola Nut|c|20|20|||||e|3
Colchicum autumnale|Autumn Crocus|t|0.2|0.2|8|10||||
Colchicum bivonae||t|0.2|0.2|9|10||||
Colchicum luteum||t|0.1|0.1|5|7||||
Coleus edulis|Gala Dinich|h||||||||1
Colletia armata||s|3.5|3|9|12|||d|
Colletia ferox||s|||||||d|
Colletia paradoxa||s|3|5|9|10|||d|
Collinsonia canadensis|Stone Root - Horse Balm|h|0.8|0.4|8|8||||
Colocasia esculenta|Taro|h|1|1|||||e|4
Colophospermum mopane|Rhodesian ironwood|c|12|12|||||d|1
Coluria geoides||h|0.3|0.3|6|6||||2
Colutea arborescens|Bladder Senna|s|3.6|3|6|9|||d|
Colutea istria|Bladder-senna|s|3||5|7|||d|
Colutea x media||s|3|3|7|8|||d|
Comandra pallida|Pale Bastard Toadflax|h|0.4||5|6||||1
Comandra richardsiana|Bastard Toad Flax|h|0.3||5|6||||1
Comandra umbellata|Bastard Toad Flax|h|0.3||4|6||||1
Combretum imberbe|Leadwood Tree|c|10|10|||||d|2
Commelina coelestis|Blue Spider Wort|h|0.5|0.3|7|9||||2
Commelina communis|Day Flower|h|0.8||7|9||||3
Commelina dianthifolia|Birdbill Dayflower|h|0.1||7|9||||2
Commelina elliptica||h|0.1||7|9||||2
Commelina erecta|Slender Day-Flower|h|0.5||7|9||||1
Commelina erecta angustifolia|Whitemouth Dayflower|h|0.8||7|9||||2
Commelina tuberosa|Commelina|h|0.1||7|9||||2
Commelina virginica|Virginia Day-Flower|h|1.2||6|8||||2
Commersonia fraseri|Brush Kurrajong|s|6|||||||
Commiphora myrrha|Myrrh|s|5|6|||||d|2
Commiphora wightii|Guggul|s|4|4|||||d|2
Comptonia peregrina|Sweet Fern|s|1.5|1|3|4|||d|3
Comptonia peregrina asplenifolia|Sweet Fern|s|1.2|1|3|4|||d|3
Conandron ramondioides||h|0.3|0.2|7|8||||1
Conanthera bifolia||t|0.5||4|4||||2
Conanthera campanulata||t|0.3||6|6||||2
Condalia globosa|Bitter Snakewood|s|3|||||||1
Condalia hookeri|Bluewood|s|3|||||||1
Condalia mexicana|Mexican bluewood|s|4|||||||2
Condalia spathulata|Knifeleaf condalia|s|3|||||||4
Condalia warnockii|Warnock’s condalia|s|3|||||||4
Condea emoryi|Desert Lavender|s|3|||||||1
Coniogramme japonica|Bamboo Fern|h|0.4||||||e|
Conioselinum pacificum|Pacific Hemlock-Parsley|h||||||||2
Conioselinum vaginatum||h|0.8||7|9||||
Conium maculatum|Hemlock|h|2|1|6|7||||1
Conoclinium coelestinum|Blue mistflower|h|0.7|0.7||||||
Conopodium majus|Pignut|h|0.3||5|6||||3
Conradina verticillata|Cumberland Rosemary|s|0.3|1|||||d|1
Conringia orientalis|Hare's Ear Mustard|h|0.5||5|7||||2
Consolida ambigua|Larkspur|h|1||7|8||||
Consolida regalis|Larkspur|h|0.5||6|7||||
Convallaria keiskei|Lily Of The Valley|h|0.3||4|5||||1
Convallaria majalis|Lily Of The Valley|h|0.2|0.3|5|6||||1
Convolvulus arvensis|Field Bindweed|l|2||6|9||||1
Convolvulus erubescens|Australian Bindweed|l|2||6|9||||
Convolvulus scammonia|Scammony|h|0.8||7|7||||
Convolvulus tricolor|Dwarf Morning Glory|h|0.3|0.2|7|9||||
Conyza canadensis|Common Horseweed|h|1|0.5|6|10||||1
Copaifera coriacea|Sapucaia tree|c|20|20|||||e|2
Copaifera guyanensis|Hoepel|c|30|30|||||e|2
Copaifera langsdorffii|Copaiba|c|18|18|||||e|1
Copaifera multijuga|Hayne oil|c|20|20|||||e|1
Copaifera officinalis|Copaiba Balsam|c|22|22|||||e|2
Copaifera reticulata|Copaiba|c|30|30|||||e|
Copernicia alba|Caranday Palm|c|18|3|||||e|2
Copernicia prunifera|Brazilian Wax Palm|c|12|3|||||e|3
Coprosma acerosa|Sand Coprosma|s|0.5|0.6|9|10|||e|2
Coprosma areolata||s|5||9|10|||e|1
Coprosma atropurpurea||s|0.1|0.4|7|8|||e|1
Coprosma billardieri|Native Currant|s|3||||||e|1
Coprosma brunnea||s|0.1||9|10|||e|2
Coprosma foetidissima||s|5||||||e|1
Coprosma grandifolia||s|5||||||e|1
Coprosma hirtella|Rough Coprosma|s|2||||||e|1
Coprosma lucida||s|5||||||e|2
Coprosma moorei||s|0.1||||||e|1
Coprosma nitida||s|2||||||e|2
Coprosma petriei||s|0.1|0.5|||8|8|e|1
Coprosma propinqua||s|6||2|3|8|9|e|1
Coprosma pumila||s|0.1||||||e|1
Coprosma repens|Mirror Plant|s|2|2|5|6|||e|1
Coprosma rhamnoides||s|2||||||e|1
Coprosma robusta||s|5||||||e|1
Coprosma rotundifolia||s|2.4||||||e|1
Coprosma rugosa||s|3||1|2|8|10|e|1
Coprosma serrulata||s|0.6||||||e|1
Coprosma virescens||s|2||||||e|1
Coptis brachypetala||h|0.2|0.5|||||e|
Coptis chinensis|Huang Lian|h|0.3|0.2|2|3|||e|
Coptis deltoidea||h|0.2||3|4|||e|
Coptis japonica||h|0.2|0.5|5|5|||e|
Coptis occidentalis|Idaho goldthread|h|0.2||4|5|||e|
Coptis teeta|Yun Lian|h|0.2||||||e|1
Coptis trifolia|Goldthread|h|0.2|0.5|5|5|||e|2
Corallorhiza maculata|Summer Coralroot|h|0.5||6|8||||
Corallorhiza odontorhiza|Autumn Coralroot|h|0.4||7|10||||
Corchorus capsularis|Jute|h|3.5||8|8|10|10||3
Corchorus olitorius|Jew's Mallow|h|3.5||8|10|10|10||4
Cordeauxia edulis|Yeheb. Yeheb nut|s|4|4|||||e|3
Cordia alliodora|Ecuador laurel|c|30|20|||||d|2
Cordia bicolor|Muneco|c|15|15|||||d|1
Cordyline australis|Cabbage Tree|c|15|5|8|9|||e|3
Cordyline indivisa|Cabbage Tree|u|8|2|||||e|3
Corema album|Portuguese Crowberry|s|0.3||||||e|1
Corema conradii|Poverty Grass|s|0.3||4|4|||e|1
Coreopsis auriculata|Tickseed|h|1.5||7|8||||
Coreopsis calliopsidea|Leafstem tickseed|h|0.6||9|10||||
Coreopsis gigantea|Giant coreopsis|h|2.5|||||||
Coreopsis rosea|Pink tickseed|h|0.6|0.6||||||
Coreopsis tinctoria|Coreopsis|h|0.8|0.2|6|9||||1
Coreopsis tinctoria atkinsoniana|Coreopsis|h|0.6|||||||1
Coreopsis verticillata|Whorled tickseed|h|1|1||||||1
Coriandrum sativum|Coriander - Dhania - Cilantro|h|0.5|0.3|6|7|8|9||4
Coriaria microphylla||s|1.2||7|8|||d|
Coriaria myrtifolia|Redoul|s|1.8||7|8|||d|
Coriaria napalensis|Masuri Berry|s|2.5||5|5|||d|2
Coriaria ruscifolia||s|1||7|8|||d|2
Coriaria sarmentosa|Tuhu|s|1||7|8|||d|2
Coriaria sinica||s|5||7|8|||d|2
Coriaria terminalis||s|1.2|2|7|8|8|9|d|2
Corispermum declinatum||h|0.5||7|9||||1
Cornus alba|Tartarian Dogwood|s|3|3|6|7||||
Cornus alternifolia|Green Osier|s|6|6|6|6|||d|
Cornus amomum|Silky Dogwood|s|3||7|7|||d|1
Cornus asperifolia drummondii|Roughleaf Dogwood|s|4||7|8|||d|
Cornus australis||s|4||7|8|||d|1
Cornus canadensis|Creeping Dogwood|h|0.3|1|6|6||||4
Cornus capitata|Bentham's Cornel|c|12|12|6|7|9|11|e|4
Cornus chinensis||c|10||2|3|9|9|d|2
Cornus controversa|Giant Dogwood|c|15|15|6|7|9|10|d|2
Cornus coreana||c|20||5|6|||d|
Cornus elliptica||c|10|10|6|7|9|11|e|4
Cornus florida|Flowering Dogwood|s|6|8|5|5|||d|2
Cornus hemsleyi||s|4||7|7|||d|
Cornus hongkongensis||s|15||4|6|10|12|e|1
Cornus iberica||s|4||||||d|2
Cornus kousa|Japanese Dogwood|c|10|6|6|6|9|10|d|5
Cornus kousa chinensis|Japanese Dogwood|c|10|6|6|6|9|9|d|5
Cornus macrophylla|Large-Leaf Dogwood|c|15|10|7|8|8|10|d|2
Cornus mas|Cornelian Cherry|s|5|5|2|3|9|9|d|4
Cornus monbeigii||s|5||7|8|9|11|d|1
Cornus multinervosa||u|8||5|6|10|11|d|2
Cornus nuttallii|Mountain Dogwood|c|10|7|5|5|10|10|d|1
Cornus oblonga|Oblong-Petal Dogwood|u|6||9|11|||e|
Cornus occidentalis|Western Dogwood|s|6||5|6|||d|1
Cornus officinalis|Shan Zhu Yu|s|10|10|2|3|9|9|d|4
Cornus poliophylla||s|4||7|8|||d|1
Cornus quinquenervis||s|3||7|8|10|11|d|2
Cornus rugosa|Round-Leaved Dogwood|s|3||||||d|
Cornus sanguinea|Dogwood|s|3||6|7|9|9|d|2
Cornus sericea|Red Osier Dogwood|s|2.5|4|5|6|||d|2
Cornus sessilis|Blackfruit dogwood|s|3||4|4|9|9|d|2
Cornus suecica|Dwarf Cornel|h|0.2|0.3|6|7||||2
Cornus walteri||c|10||5|6|||d|
Cornus wilsoniana||c|10||5|5||||
Cornus x unalaschkensis|Bunchberry|h|0.2|0.3|6|7||||3
Corokia x virgata||s|3|3.5|5|5|||e|
Coronilla emerus|Scorpion Senna|s|2.7||5|10|||e|
Coronilla scorpioides|Annual Scorpion Vetch|h|0.4|||||||
Coronilla varia|Crown Vetch|h|0.3|1|6|11||||
Coronopus didymus|Swine Wartcress|h|0.3|0.2|7|9||||2
Coronopus squamatus|Crowfoot|h|0.3||6|9||||1
Correa alba|Cape Barren Tea|s|1.5|1.5|4|6|||e|1
Corrigiola littoralis|Strapwort|h|0.3||7|9||||1
Cortaderia selloana|Pampas Grass|h|3|1.2|8|10|||e|
Corydalis ambigua||h|0.2|0.1||||||1
Corydalis aurea|Scrambled Eggs|h|0.5||4|5||||
Corydalis cava||h|0.2|0.1|2|5||||
Corydalis edulis||h||||||||1
Corydalis falconeri||h||||||||
Corydalis govaniana||h||||||||
Corydalis incisa|Incised fumewort|h|0.3|||||||1
Corydalis intermedia||h|0.2|||||||
Corydalis juncea||h||||||||1
Corydalis ochotensis||h|1|||||||1
Corydalis pallida||h|0.3|||||||1
Corydalis solida|Fumewort|h|0.2|0.1|4|5||||1
Corydalis ternata|Three-Leaf Corydalis|h|0.2|||||||
Corydalis vaginans||h|||7|8||||
Corydalis yanhusuo|Yan Hu Suo|h||||||||
Corylus americana|American Hazel|u|3||4|5|9|10|d|3
Corylus avellana|Common Hazel|u|6|3|1|4|9|10|d|5
Corylus avellana pontica||u|||4|5|9|10|d|4
Corylus chinensis|Chinese Hazel|c|24||4|5|9|10|d|2
Corylus colurna|Turkish Hazel|c|20|7|4|5|9|10|d|3
Corylus cornuta|Beaked Hazel|s|3||4|5|9|10|d|3
Corylus cornuta californica|California Hazel|s|8||4|5|9|10|d|3
Corylus fargesii||c|15||5|5|8|8|d|2
Corylus ferox|Himalayan Hazel|c|10||||||d|2
Corylus heterophylla|Siberian Filbert|u|7||4|5|9|10|d|3
Corylus hybrids & neohybrids|Hybrid & Neohybrids|s|25|20|||||d|5
Corylus jacquemontii|Indian Tree Hazel|c|25||4|5|9|10|d|3
Corylus maxima|Filbert|s|6|5|4|5|9|10|d|5
Corylus sieboldiana|Japanese Hazel|s|5||||||d|3
Corylus sieboldiana mandschurica|Hairy hazel|s|4.5||4|5|9|10|d|3
Corylus tibetica||c|15||4|5|9|10|d|2
Corylus x colurnoides|Trazel|c|15|15|4|5|||d|3
Corylus x vilmorinii|Chinese Trazel|c|25||||||d|2
Corymbia citriodora|Lemon-Scented Gum|c|45|30|||||e|2
Corynocarpus laevigatus|New Zealand Laurel|c|12|8|5|6|12|2|e|2
Corynocarpus spp.|Karaka|c|15|12|||||e|2
Corypha utan|Gebang Palm. Corypha palm|c|18|4|||||e|3
Cosmos bipinnatus|Cosmos|h|1||8|9||||
Costus afer|Spiral Ginger|h|4|4|||||e|2
Cotinus coggygria|Smoke Tree|s|5|5|6|7|||d|1
Cotinus obovatus|Chittamwood|s|10|8|4|5|||d|
Cotoneaster acuminatus|Acuminate cotoneaster|s|4||6|6|||d|
Cotoneaster bacillaris||s|5||6|6|||d|
Cotoneaster conspicuus|Tibetan Cotoneaster|s|3|3|5|6|||e|
Cotoneaster coriaceus||s|4|4|6|7|||e|
Cotoneaster divaricatus|Spreading Cotoneaster|s|2|3|7|8|||d|
Cotoneaster franchetii|Orange cotoneaster|s|3|3|5|5|||e|1
Cotoneaster frigidus||s|10|10|6|6|||d|
Cotoneaster glaucophyllus||s|3|3|7|7|||e|
Cotoneaster microphyllus||s|1|2|5|6|||e|2
Cotoneaster racemiflorus|Black-Wood|s|2.4||5|6|||d|2
Cotoneaster serotinus||s|6|6|7|7|||e|
Cotoneaster simonsii|Simons' cotoneaster|s|3|2|5|7|||e|
Cotoneaster wardii||s|4||6|6|||e|
Cotoneaster x watereri||s|5|5|6|7|||e|
Cotula coronopifolia|Brass Buttons|h|0.1|0.5|7|8||||
Couepia bracteosa|Pajura|c|15|15|||||e|4
Coula edulis|African Walnut|c|20|20|||||e|3
Couma macrocarpa|Barca|c|25|25|||||e|4
Couma utilis|Sorva|c|12|10|||||e|4
Cousinia thomsonii||h|0.5||7|9||||1
Coutarea hexandra|Coutarea|u|4.5|4.5|||||d|
Cowania mexicana|Cliffrose|s|2||4|4|||e|
Crambe abyssinica|Abyssinian Kale|h|1|||||||1
Crambe cordifolia|Flowering sea kale|h|2|1.2|6|6||||3
Crambe kotschyana||h|2.5|2.5|6|6||||2
Crambe maritima|Sea Kale|h|0.6|0.6|6|8||||4
Crambe orientalis||h|1.2|1.2|6|6||||3
Crambe tatarica|Tartar Bread Plant|h|1|1||||||3
Crassocephalum crepidioides|Okinawa Spinach|h|0.8|0.3||||||4
Crataegomespilus dardarii|Bronvaux Medlar|u|5|3.5|5|5|||d|3
Crataegus acclivis|Scarlet Hawthorn|u|8|7|4|5|9|9|d|4
Crataegus aestivalis|Eastern Mayhaw|s|9|8|3|3|5|6|d|3
Crataegus altaica|Altai Mountain Thorn|u|6|4|||||d|3
Crataegus anomala|Arnold hawthorn|s|5||||||d|3
Crataegus apiifolia|Parsley-Leaved Hawthorn|s|4||5|5|||d|2
Crataegus aprica|Sunny Hawthorn|u|6||5|5|11|11|d|3
Crataegus armena||u|||||||d|2
Crataegus arnoldiana|Arnold Hawthorn|u|7||5|5|8|9|d|5
Crataegus atrosanguinea||u|||||||d|3
Crataegus azarolus|Azarole|c|10||6|6|||d|4
Crataegus baroussana|Tejocote|s|2|2|5|5|9|9|d|4
Crataegus caesa|Downy hawthorn|s|3|3|4|5|9|10|d|4
Crataegus calpodendron|Pear Hawthorn|u|6||6|6|10|10|d|3
Crataegus canadensis|Canadian hawthorn|u|9||5|5|9|9|d|2
Crataegus canbyi|Cockspur hawthorn|s|5|6|6|6|10|10|d|2
Crataegus champlainensis|Quebec hawthorn|u|6||||||d|4
Crataegus chlorosarca||u|6|4.5|5|5|8|9|d|3
Crataegus chrysocarpa|Fireberry Hawthorn|u|6||5|5|9|9|d|3
Crataegus coccinoides|Kansas Hawthorn|u|6||5|5|||d|3
Crataegus columbiana|Columbian Hawthorn|u|5||||||d|3
Crataegus crus-galli|Cockspur Thorn|s|10|10|6|6|10|10|d|2
Crataegus cuneata|Sanzashi|s|15||5|6|||d|3
Crataegus dilatata|Broadleaf hawthorn|u|6||5|5|9|9|d|3
Crataegus dispessa|Mink hawthorn|u|8||5|5|9|9|d|3
Crataegus douglasii|Black Hawthorn|u|9||5|5|9|9|d|4
Crataegus durobrivensis|Caughuawaga Hawthorn|s|5|5|||||d|4
Crataegus ellwangeriana|Scarlet Hawthorn|u|6|6|5|5|8|9|d|5
Crataegus elongata|Holmes' hawthorn|s|4|3|||||d|4
Crataegus erythropoda|Cerro hawthorn|u|5|||||||2
Crataegus festiva|Festive Hawthorne|s|3|3|||9|10|d|5
Crataegus flabellata|Fanleaf hawthorn|s|6||||||d|3
Crataegus flava|Summer Haw|s|8|10|5|6|||d|3
Crataegus gemosa|Haw|u|8||5|6|||d|3
Crataegus heterophylla||u|6||5|6|||d|2
Crataegus holmesiana|Holmes' hawthorn|c|10|8|5|5|8|9|d|4
Crataegus hupehensis||u|5||5|6|9|10|d|3
Crataegus illinoiensis|Illinois Hawthorn|u|5||||||d|4
Crataegus intricata|Copenhagen hawthorn|s|3||5|5|9|9|d|3
Crataegus jackii||s|3||5|5|||d|2
Crataegus jonesiae|Miss jones' hawthorn|u|6||||10|10|d|2
Crataegus laciniata|Cutleaf Hawthorn|u|6|6|6|6|9|10|d|4
Crataegus laevigata|Midland Hawthorn|s|6|6|4|5|9|11|d|3
Crataegus lobulata|Red Haw|u|9|||||||2
Crataegus macrosperma|Big-Fruit Hawthorn|u|8|8|5|5|9|9|d|3
Crataegus maximowiczii||u|7||5|5|9|10|d|2
Crataegus meyeri||s|4|4|||||d|3
Crataegus missouriensis|Missouri hawthorn|u|6||||9|9|d|5
Crataegus mollis|Red Haw|u|9|12|5|6|9|9|d|4
Crataegus monogyna|Hawthorn|s|6|6|5|6|9|11|d|3
Crataegus nigra|Hungarian Hawthorn|u|6||5|5|||d|2
Crataegus opaca|Western Mayhaw|s|9||3|3|5|6|d|3
Crataegus parvifolia||u|||||||d|2
Crataegus pedicellata|Scarlet Haw|s|7|7|4|5|10|10|d|5
Crataegus pedicellata gloriosa|Scarlet Haw|s|7|7|4|5|10|10|d|3
Crataegus pennsylvanica|Pennsylvania Hawthorn|u|9||5|5|||d|5
Crataegus pentagyna||u|6||6|6|||d|3
Crataegus phaenopyrum|Washington Thorn|c|10|10|7|7|10|10|d|2
Crataegus pinnatifida|Chinese Haw|u|7|7|5|5|9|10|d|3
Crataegus pinnatifida major|Chinese Haw|u|7.5||5|5|||d|4
Crataegus pontica|Turkish Haw|u|||||||d|4
Crataegus pringlei|Pringle's hawthorn|u|7||||||d|2
Crataegus pruinosa|Frosted Hawthorn|u|6||5|5|10|10|d|3
Crataegus pubescens|Manzanilla|c|10||||||d|3
Crataegus pubescens stipulacea|Manzanilla|u|9||6|6|10|10|d|3
Crataegus punctata|Dotted Hawthorn|c|10||6|6|10|10|d|3
Crataegus reverchonii|Reverchon's Hawthorn|s|3||5|5|9|9|d|2
Crataegus rivularis|River Hawthorn|u|4||5|5|10|10|d|3
Crataegus rotundifolia||u|6|4|6|6|9|9|d|3
Crataegus sanguinea||s|6||5|6|8|9|d|2
Crataegus schraderana|Blue hawthorn|u|6||6|6|||d|5
Crataegus songorica||s|4.5||5|5|9|9|d|3
Crataegus species||s|||||||d|3
Crataegus stipulosa||u|||||||d|2
Crataegus submollis|Quebec Hawthorn|u|7|7|6|6|9|9|d|4
Crataegus subvillosa||u|||||||d|2
Crataegus succulenta|Fleshy hawthorn|s|6||5|6|||d|4
Crataegus szovitskii||s|||||||d|3
Crataegus tanacetifolia|Tansy-Leaved Thorn|c|10|8|6|6|9|9|d|5
Crataegus uniflora|Dwarf hawthorn|s|3||5|5|10|10|d|2
Crataegus x grignonensis||s|4||||||d|3
Crepis acuminata|Tapertip Hawksbeard|h|0.5|||||||3
Crepis bursifolia|Italian hawksbeard|h||||||||2
Crepis occidentalis|Western hawksbeard|h|1|||||||3
Crepis runcinata|Fiddleleaf hawksbeard|h|0.6|||||||1
Crepis sancta||h||||||||2
Crepis tectorum|Narrow-Leaved Hawksbeard|h||||||||1
Crepis vesicaria|Beaked hawksbeard|h|0.8||5|7||||1
Crepis zacintha|Striped Hawksbeard|h|0.3|||||||2
Crescentia alata|Jicaro. Mexican calabash|u|8|8|||||d|2
Crescentia cujete|Calabash Tree|c|10|10|||||d|3
Crinum asiaticum|Asian Poison Bulb|t|1.2||6|8||||
Crinum bulbispermum|Hardy swamplily|t|1|0.6|6|8||||1
Crinum flaccidum|Murray Lily|t|0.6||7|7||||2
Crithmum maritimum|Rock Samphire|h|0.3|0.3|6|8|8|10||2
Crocosmia aurea|Montbretia|t|1|0.5|7|8||||1
Crocus cancellatus||t|0.1|0.1|9|11||||1
Crocus kotschyanus||t|0.3|0.1|9|11||||1
Crocus nudiflorus||t|0.2||9|10||||2
Crocus sativus|Saffron|t|0.1|0.1|10|10||||3
Crocus serotinus||t|0.1||11|12||||2
Crotalaria juncea|Sun Hemp|h|1.6|0.4||||||1
Crotalaria sessiliflora||h|0.6||9|10||||1
Croton lechleri|Sangre De Grado|c|12|12|||||e|
Croton megalocarpus|Croton tree|c|25|25|||||d|
Croton palanostigma|Sangre De Grado|c|12|12||||||
Croton salutaris|Sangre De Grado|c|12|12||||||
Croton tiglium|Croton Oil Plant. Croton|u|7|7|||||e|
Cruciata laevipes|Crosswort|h|0.6||5|6||||2
Cryptocarya alba|Peumo|c|12|||||||2
Cryptomeria japonica|Japanese Cedar|c|20|8|2|3|||e|
Cryptostegia grandiflora|India Rubber Vine|l|15|0.3|||||e|
Cryptotaenia canadensis|Honewort|h|1|0.6||||||3
Cryptotaenia japonica|Mitsuba|h|1|0.6|7|8|||e|4
Cucubalus baccifer|Berry-Bearing Catchfly|h|1|||||||1
Cucumis anguria|Gherkin|l|2.4||7|9|8|10||3
Cucumis melo|Melon|l|1.5||7|9|8|10||4
Cucumis melo agrestis|Wild Melon|l|1.5||7|9|8|10||3
Cucumis melo cantalupensis|Cantaloupe Melon|l|1.5||7|9|8|10||4
Cucumis melo chito|Orange Melon|l|1.5||7|9|8|10||3
Cucumis melo conomon|Pickling Melon|l|1.5||7|9|8|10||4
Cucumis melo flexuosus|Serpent Melon|l|1.5||7|9|8|10||4
Cucumis melo inodorus|Honeydew Melon|l|1.5||7|9|8|10||4
Cucumis melo momordica|Snap Melon|l|1.5||7|9|8|10||4
Cucumis metuliferus|Horned Cucumber|l|1.5||7|9|8|10||2
Cucumis sativus|Cucumber|l|2||7|9|8|10||4
Cucurbita argyrosperma|Cushaw Pumpkin|l|0.5|3|7|9|8|10||4
Cucurbita digitata|Fingerleaf Gourd. Coyote Gourd|h|3|0.2|||||e|3
Cucurbita ficifolia|Malabar Gourd|l|||7|9|8|10||3
Cucurbita foetidissima|Buffalo Gourd|l|6||7|9|8|10||3
Cucurbita maxima|Winter Squash|l|0.6|5|7|9|8|10||5
Cucurbita moschata|Squash|l|0.6|4|7|9|8|10||5
Cucurbita palmata|Coyote Gourd.|l|3|||||||3
Cucurbita pepo|Pumpkin|l|0.6|5|7|9|8|10||4
Cudrania tricuspidata|Silkworm Thorn|u|6|6|7|7|||d|2
Cullen corylifolium|Bu Gu Zhi|h|0.6|0.6||||||1
Cuminum cyminum|Cumin - Jeera|h|0.3|0.2|6|7|8|9||4
Cunila origanoides|Stone Mint|h|0.3||7|8||||2
Cunninghamia lanceolata|Chinese Fir|c|15|6|1|5|||e|
Cuphea viscosissima|Tarweed|h|0.5|||||||2
Cupressocyparis leylandii|Leyland Cypress|c|40|5|||||e|
Cupressus arizonica|Arizona Cypress|c|25||8|9|||e|
Cupressus funebris|Chinese Weeping Cypress|c|25||4|5|||e|
Cupressus lusitanica|Mexican Cypress|c|35|20|||||e|
Cupressus macrocarpa|Monterey Cypress|c|25|25|4|6|||e|
Cupressus sempervirens|Italian Cypress|c|30|5|1|2|||e|
Cupressus torulosa|Himalayan Cypress|c|40||||||e|
Curculigo orchioides|Star grass|h|0.5|0.5|||||e|1
Cuscuta californica|California Dodder|h|0.5|||||||1
Cuscuta chinensis|Chinese Dodder|h||||||||
Cuscuta epithymum|Lesser Dodder|h|1||6|10||||
Cuscuta europaea|Greater dodder|h|||8|9||||
Cuscuta japonica|Japanese Dodder|l|1||8|9||||1
Cuscuta megalocarpa|Bigfruit Dodder|h|1|||||||1
Cuscuta reflexa|Dodder|h||||||||
Cuscuta umbellata|Flatglobe dodder|h|0.8|||||||1
Cyamopsis tetragonoloba|Guar|h|2|1|||||e|4
Cyananthus lobatus|Trailing Bellflower|h|0.1|0.5|9|10||||
Cyanella amboensis|Lady's Hand|t||||||||1
Cyanella capensis|Lady's Hand|t|0.3||7|8||||1
Cyanella hyacinthoides|Lady's Hand|t|0.3|0.2|7|8||||1
Cyanella lutea|Lady's Hand|t|0.2|0.1||||||1
Cyanella orchidiformis|Lady's Hand|t|0.3|||||||1
Cyathea dealbata|Tree Fern|h|9|2|||||e|2
Cyathea medullaris|Black Tree Fern|h|9|6|||||e|2
Cyathodes colensoi||s|0.3|0.3|4|5|||e|2
Cyathodes fasciculata||s|4||||||e|2
Cyathodes fraseri||s|0.2|0.3|5|6|||e|2
Cyathodes glauca|Cheese Berry|s|1.5||||||e|1
Cyathodes juniperina||s|2||5|7|||e|2
Cyathodes oxycedrus||h||||||||
Cyathodes parviflora|Pink Mountain Berry|s|1||||||e|2
Cyathodes straminea||s|||||||e|1
Cycas circinalis|Sago Palm|s|3.5||||||e|2
Cycas revoluta|Japanese Sago Palm|u|3.5|3.5|5|7|10|11|e|2
Cycas spp.|Cycas|h|4|4|||||e|2
Cyclamen hederifolium|Cyclamen|h|0.1|0.2|7|11||||
Cyclanthera brachystachya|Cuchinito|h|3||8|9||||1
Cyclanthera pedata|Achocha|h|4.5||8|9||||3
Cyclea hypoglauca||l||||||||
Cycloloma atriplicifolium|Winged Pigweed|h|0.5||8|9|9|10||3
Cyclospermum leptophyllum|Slender Celery|h|0.7||5|6||||1
Cydonia oblonga|Quince|u|7.5|7|5|5|11|11|d|4
Cylindropuntia acanthocarpa|Buckhorn Cholla|u|4|||||||3
Cylindropuntia arbuscula|Arizona Pencil Cholla|u|3|||||||3
Cylindropuntia bigelovii|Teddybear Cholla|u|2.5|||||||2
Cylindropuntia echinocarpa|Gold cholla|s|1.8|||||||2
Cylindropuntia fulgida|Chainfruit cholla|s|3|||||||3
Cylindropuntia imbricata|Tree cholla|u|2|||||||2
Cylindropuntia imbricata subsp. spinosior|Cane Cholla|s|2|||||||2
Cylindropuntia leptocaulis|Christmas Cholla|s|2|||||||3
Cylindropuntia ramosissima|Diamond Cholla|s|1|||||||2
Cylindropuntia spp.|Cholla|h|2|2|||||e|3
Cylindropuntia thurberi subsp. versicolor|Staghorn cholla|s|1|||||||3
Cylindropuntia whipplei|Whipple’s Cholla|s|1|||||||3
Cymbalaria muralis|Kenilworth Ivy|h|0.1|0.4|5|9||||2
Cymbonotus lawsonianus|Bear's Ear|h||||||||
Cymbopogon citratus|Lemon Grass|h|1.5|1.5|||||e|3
Cymopterus acaulis|Plains Springparsley|h|0.1|||||||4
Cymopterus bulbosus|Bulb Wavywing|h|0.2|||||||3
Cymopterus fendleri|Fendler's Springparsley|h||||||||2
Cymopterus globosus|Globe Springparsley|h|0.2|||||||2
Cymopterus glomeratus|Plains Spring-parsley|h|0.2|||||||4
Cymopterus longipes|Longstalk Spring Parsley|h|0.3|||||||3
Cymopterus montanus|Mountain Spring Parsley|h|0.2|||||||2
Cymopterus newberryi|Sweetroot Spring Parsley|h|0.3|||||||2
Cymopterus purpurascens|Gamote|h|0.3|0.3||||||3
Cymopterus purpurescens|Widewing Springparsley|h||||||||3
Cymopterus purpureus|Purple springparsley|h|0.3|||||||3
Cynanchum acutum||l|3||7|7||||
Cynanchum amplexicaule||l|1||6|9|8|11||1
Cynanchum arnottianum||l||||||||
Cynanchum ascyrifolium|Cruel Plant|h|0.7||6|7||||
Cynanchum atratum|Bai Wei|l|0.6||5|6||||1
Cynanchum caudatum||l|||7|8||||1
Cynanchum glaucescens||l|0.6||6|10||||
Cynanchum japonicum||l|0.6||5|6||||
Cynanchum paniculatum||l|1||7|8||||1
Cynanchum sibiricum||l||||||||1
Cynanchum stauntonii||l|1||6|8||||
Cynanchum wilfordii||h|2.5||7|8||||
Cynara cardunculus|Cardoon|h|2|1|8|9||||3
Cynara humilis|Wild thistle|h|0.3|||||||2
Cynara scolymus|Globe Artichoke|h|1.5|1|8|9||||4
Cynodon dactylon|Bermuda Grass|h|0.3|0.5|8|10|||e|2
Cynoglossum grande|Pacific Hound's Tongue|h|0.8||4|5||||1
Cynoglossum officinale|Hound's Tongue|h|0.8|0.5|6|8||||1
Cynometra alexandri|Uganda ironwood|c|30|30|||||e|
Cyperus aristatus|Bearded nutsedge|h|0.5|||||||2
Cyperus articulatus|Jointed flatsedge|h|1.8|0.5|||||e|1
Cyperus cephalotes|Bhada|h|0.3|0.1|||||e|
Cyperus distans|Slender Cyperus|h|0.5||8|9||||1
Cyperus erythrorhizos|Redroot Flatsedge|h|0.8|||||||2
Cyperus esculentus|Tiger Nut|h|0.9|||||||4
Cyperus fendlerianus|Fendler's Flatsedge|h|0.7|||||||2
Cyperus giganteus|Piripiri|h|1.5|0.2|||||e|
Cyperus longus|Galingale|h|1.2|2|8|9|||e|2
Cyperus odoratus|Fragrant or rusty flatsedge|h|0.8|||||||3
Cyperus papyrus|Papyrus. Papyrus sedge|h|5|0.3|||||e|2
Cyperus rotundus|Purple Nutsedge|h|0.6|1|3|7||||3
Cyperus schweinitzii|Flatsedge|h|0.8|||||||2
Cyperus setigerus|Lean flatsedge|h|1|||||||2
Cyperus tegetiformis||h||||||||
Cyperus textilis|Flat sedge|h|1.5|1|||||e|
Cyperus ustulatus||h|1.2|||||||
Cyphomandra betacea|Tree Tomato|u|5|4|||||e|3
Cyphomandra casana|Casana|u|2||||||e|3
Cyphomandra fragrans||u|2||||||e|3
Cyphomandra hartwegii|Hartweg's cyphomandra|u|2||||||e|3
Cypripedium acaule|Nerve Root|h|0.4||5|6||||
Cypripedium calceolus parviflorum|Nerve Root|h|0.6|0.3|5|8||||
Cypripedium calceolus pubescens|Nerve Root|h|0.6|0.3|5|5||||
Cyrilla racemiflora|Leatherwood|s|1.2|2|8|10|||d|
Cyrtanthus breviflorus|Fire Lily|t|0.3|0.1|||||e|1
Cyrtomium falcatum|Holly Fern|h|0.1||||||e|
Cyrtomium fortunei|Asian netvein hollyfern|h|0.5|0.4|||||e|
Cystopteris bulbifera|Berry Bladder Fern|h|0.2|0.2|||||d|1
Cystopteris fragilis|Brittle Bladder Fern|h|0.2|0.2|||||d|1
Cystopteris montana|Mountain Bladder Fern|h|0.3||||||d|1
Cytinus hypocistus||h||||||||1
Cytisus decumbens|Prostrate Broom|s|0.2|1|||||e|
Cytisus multiflorus|White Spanish Broom|s|1.5|||||||
Cytisus scoparius|Broom|s|2.4|1|5|6|||d|1
Cytisus striatus|Portuguese Broom|s|2|||||||
Cytisus x praecox|Warminster Broom|s|1|||||||
Dacrycarpus dacrydioides|Kahikatea|u|6||||||e|2
Dacrydium cupressinum|Rimu|c|30||||||e|2
Dacryodes edulis|Bush Butter Tree|c|20|20|||||e|5
Dactyladenia barteri|Monkey Fruit|c|10|10|||||e|
Dactylis glomerata|Cock's Foot|h|1|0.3|5|8|||e|
Dactyloctenium aegyptium|Crowfoot grass|h|0.5|||||||2
Dactyloctenium radulans|Button Grass|h|0.2|||||||1
Dactylorhiza incarnata|Marsh Orchid|t|0.3||6|7||||2
Dactylorhiza maculata|Spotted Orchid|t|0.6||6|8||||2
Dahlia pinnata|Dahlia|h|1||6|10||||1
Dahlia rosea|Dahlia|h|1.5||8|10||||1
Dalbergia baronii|Palissandre rouge des marais|c|20|20|||||d|
Dalbergia cochinchinensis|Siam Rosewood|c|25|20|||||e|
Dalbergia greveana|Madagascar Rosewood|c|15|12|||||d|
Dalbergia hupeana||c|15|||||||1
Dalbergia latifolia|Black Rosewood|c|30|30|||||d|
Dalbergia louvelii|Andramena|c|15|15|||||d|
Dalbergia melanoxylon|African Blackwood|u|6|6|||||d|
Dalbergia monticola|Hazovola|c|12|12|||||d|
Dalbergia nigra|Brazilian Rosewood|c|20|20|||||d|
Dalbergia oliveri|Redwood|c|23|20|||||d|
Dalbergia retusa|Cocobolo|c|20|20|||||d|
Dalbergia stevensonii|Honduras Rosewood|c|20|20|||||e|
Dalea candida|White Prairie Clover|h|0.7||7|8||||3
Dalea candida oligophylla|White Prairie Clover|h|0.7||7|8||||3
Dalea foliolosa|Leafy prairie-clover|h|0.8|||||||2
Dalea gattingeri|Purpletassels|h|0.4||7|7||||2
Dalea lanata|Woolly Prairie-Clover|h|0.6|||||||2
Dalea lasiathera|Pecos prairie-clover|h|0.2|||||||2
Dalea purpurea|Purple Prairie Clover|h|0.9||7|7||||2
Damasonium alisma|Thrumwort|h|0.3||6|8||||1
Daniellia ogea|Accra copal|c|40|35|||||d|
Daniellia oliveri|African Copaiba Balsam Tree|c|25|25|||||d|2
Daphne bholua||s|2|1.5|1|4|||e|
Daphne genkwa|Lilac Daphne|s|1.5|1.5|4|5|||d|
Daphne gnidium|Flax-Leaved Daphne|s|1.5||6|7|||e|
Daphne involucrata||s|||||||d|
Daphne laureola|Spurge Laurel|s|1||2|4|||e|
Daphne mezereum|Mezereon|s|1.5|1.5|2|3|||d|
Daphne odora|Winter Daphne|s|1.5|1.5|1|3|||e|
Daphne oleoides||s|1||5|6|||e|1
Daphne papyracea||s|1.5||1|4|||e|
Daphne pseudomezereum||s|1.5||3|4|||d|
Daphniphyllum himalense||u|6||||||e|1
Daphniphyllum macropodum||s|6|6|5|5|||e|1
Darmera peltata|Umbrella Plant|h|1.2|0.6|4|4||||2
Dasylirion leiophyllum|Green sotol|s|1.5|||||||3
Dasylirion simplex||s||||||||2
Dasylirion texanum|Texas sotol|h|1.2||6|7||||3
Dasylirion wheeleri|Common Sotol|u|1.5||8|9|||e|3
Datisca cannabina|Acalbir|h|1.8|1|9|9||||
Datura inoxia|Downy Thorn Apple|h|1|||||||1
Datura metel|Thorn Apple|h|1.5||6|7||||1
Datura quercifolia|Oak Leaf Datura|h|1.5|||||||1
Datura stramonium|Thorn Apple|h|1.5|1|7|10||||
Daucus carota|Wild Carrot|h|0.6|0.3|6|8||||3
Daucus carota sativus|Carrot|h|1.2|0.3|6|8||||5
Daucus pusillus|Western Carrot|h|0.6|0.3||||||3
Daviesia horrida||s|1.6|||||||
Debregeasia edulis||s|||||||e|2
Debregeasia hypoleuca||s|5||||10|11|e|2
Debregeasia longifolia|Wild Rhea|s|5||7|9|10|2|e|1
Debregeasia wallichiana||u|5||7|8|||e|
Decaisnea fargesii|Blue Sausage Fruit|s|4|4|6|6|9|10|d|3
Decaisnea insignis||s|3.5||6|6|9|10|d|2
Decemium appendiculatum|Waterleaf|h|0.4||6|7||||1
Deguelia utilis|Barbasco|c|15|15|||||e|
Deinanthe bifida||h|0.4|0.3|8|9||||1
Delphinium brachycentrum|Northern larkspur|h|1|1|7|8||||
Delphinium brunonianum||h|0.5|0.3|6|7||||
Delphinium caeruleum||h|0.3|0.3|7|8||||
Delphinium cashmerianum||h|0.5|0.3|6|7||||
Delphinium denudatum||h|1||7|8||||
Delphinium elatum|Candle larkspur|h|1|0.3|6|7||||
Delphinium glaucum|Giant Larkspur|h|1.8||7|8||||
Delphinium menziesii|Menzies' Larkspur|h|0.5||4|6||||
Delphinium nudicaule|Red Larkspur|h|0.3|0.3|6|8||||
Delphinium nuttallianum|Larkspur|h|0.3||5|7||||
Delphinium semibarbatum|Zalil|h|0.5|0.3|5|7||||
Delphinium staphisagria|Stavesacre|h|1||5|8||||
Dendranthema indicum|Chrysanthemum|h|0.6|0.6|8|10||||2
Dendranthema lavandulifolium||h|1.5||8|10||||2
Dendranthema nubigenum||s|0.2|||||||
Dendranthema x grandiflorum|Chrysanthemum|h|1.5||8|10||||2
Dendrobium nobile||h|0.6||3|5|||e|
Dendrocalamus asper|Giant Bamboo|s|15|5|||||e|4
Dendrocalamus brandesii|Velvet Leaf Bamboo|s|25|10|||||e|3
Dendrocalamus giganteus|Giant Bamboo|s|30|15|||||e|2
Dendrocalamus hamiltonii|Tama Bamboo. Tufted bamboo|s|15|2|||||e|3
Dendrocalamus hookeri|Bhalu bans|s|20|2|||||e|2
Dendrocalamus latiflorus|Sweet Bamboo|s|20|10|||||e|4
Dendrocalamus membranaceus|White bamboo|s|15|4|||||e|3
Dendrocalamus strictus|Male Bamboo. Calcutta Stricta or Bamboo|s|15|3|||||e|3
Dendrostellera arenaria|Diarthron|s|0.3|||||||
Dennstaedtia punctilobula|Hay-scented fern|h|0.6|0.3|||||e|
Dentaria diphylla|Crinkleroot|h|0.3||5|6||||4
Dentaria laciniata|Cut-Leaved Toothwort|h|0.3||4|4||||3
Dentaria maxima|Large Toothwort|h|0.3|||||||1
Deschampsia caespitosa|Tussock Grass|h|1|0.5|6|8|||e|2
Deschampsia danthonioides|Annual Hairgrass|h|0.3|||||||2
Descurainia antarctica||h|0.1||||8|9||2
Descurainia incana|Mountain or Gray Tansy Mustard|h|1||6|8|8|9||3
Descurainia obtusa|Desert Tansymustard|h|1|||||||3
Descurainia pinnata|Western tansymustard|h|0.9||6|8|8|9||3
Descurainia sophia|Flixweed|h|0.8||6|8|8|9||3
Desfontainia spinosa|Taique|s|2.5|1.5|8|10|||e|
Desmanthus illinoensis|Prairie Mimosa|h|1.3||5|7||||4
Desmodium canadense|Showy tick-trefoil|h|0.9|0.6||||||
Desmodium caudatum||s|1.5||7|9|||d|
Desmodium cinereum|Rensoni. Tickclover|h|2|2|||||e|
Desmodium elegans||s|1.5|1.5|8|10|||d|
Desmodium glutinosum|Pointed-leaved Ticktrefoil|h|0.9|0.9||||||
Desmodium intortum|Pega-pega. Beggarlice|h|1.5|0.2|||||e|
Desmodium paniculatum|Panicled tick trefoil|h|1|0.2|||||e|
Desmodium styracifolium|Guang Jing Qian Cao|h|0.8|||||||
Desmodium triflorum|Three-flower beggarweed|h|0.2|0.2||||||
Desmodium uncinatum|Silverleaf desmodium. Spanish tick-clover|h|2|0.2|||||e|
Desmoschoenus spiralis||h|0.9|||||||1
Deutzia scabra|Fuzzy pride-of-rochester|s|3|2|||||d|1
Dianella caerulea|Blue Flax Lily|h|0.8|0.3|5|7|||e|2
Dianella congesta|Beach Flax Lily|h|1||5|7|||e|2
Dianella laevis|Flax Lily|h|1||5|7|||e|
Dianella revoluta|Flax Lily|h|1||5|7|||e|2
Dianella tasmanica|Flax Lily|h|1|0.5|5|7|||e|
Dianthus anatolicus||h|0.4|0.5|7|8||||
Dianthus barbatus|Sweet William|h|0.6||7|8||||1
Dianthus caryophyllus|Carnation|h|1|0.5|7|8||||2
Dianthus chinensis|Chinese Pink|h|0.7||7|8||||
Dianthus gratianopolitanus|Cheddar Pink|h|0.3|0.5|5|7||||
Dianthus plumarius|Pink|h|0.4||6|8|||e|1
Dianthus superbus|Fringed Pink|h|0.6||6|9||||2
Dicentra canadensis|Squirrel Corn|h|0.2||5|5||||1
Dicentra cucullaria|Dutchman's Breeches|h|0.1|0.3|5|5||||
Dicentra eximia|Dwarf bleeding heart|g|0.4|0.4||||||
Dicentra spectabilis|Bleeding Heart|h|0.6|0.5|5|7||||1
Dichelachne crinita|Plume Grass|h|0.6|||||||
Dichelostemma pulchellum|Wild Hyacinth|t|0.6|0.1|5|6||||4
Dichelostemma volubile|Snake Lily|t|3.6||7|7||||2
Dichondra micrantha|Asian ponysfoot|h|0.1|1|3|5||||
Dichopogon fimbriatus|Chocolate Lily|h|0.5|||||||3
Dichopogon strictus|Chocolate Lily|h|0.9||11|11||||3
Dichroa febrifuga|Chinese Quinine|s|2||6|8|||e|
Dichrostachys cinerea|Marabou Thorn|s|8|8|||||e|2
Dicksonia antarctica|Tree Fern|h|9|4|||||e|1
Dicoria brandegei||h||||||||
Dicoria canescens|Desert twinbugs|h|0.8|||||||1
Dicorynia guianensis|Angelique|c|35|20|||||e|
Dictamnus albus|Burning Bush|h|1|0.6|6|7||||2
Dictyosperma album|Hurricane Palm|c|15|8|||||e|4
Diervilla lonicera|Bush Honeysuckle|s|1|1|7|8|||d|
Digitalis ferruginea|Rusty Foxglove|h|1.2|0.3|7|7||||
Digitalis grandiflora|Large Yellow Foxglove|h|0.9|0.3|7|8|||e|
Digitalis laevigata||h|1||7|7||||
Digitalis lanata|Grecian Foxglove|h|0.6|0.3|6|7|||e|
Digitalis lutea|Yellow Foxglove|h|0.6|0.3|7|7||||
Digitalis purpurea|Foxglove|h|1.2|0.6|6|9||||
Digitaria ciliaris|Southern Crab Grass|h|0.6|||||||1
Digitaria sanguinalis|Crab Grass|h|0.5||8|9||||2
Dimocarpus longan|Longan|c|12|12|||||e|4
Dinebra panicea subsp. brachiata|Red Sprangletop|h|1|||||||5
Dinebra viscida|Sticky Sprangletop|h|1|||||||4
Dioscorea alata|Water Yam|l|15|0.5|||||e|4
Dioscorea batatas|Chinese Yam|h|3|1.5|9|10||||5
Dioscorea bulbifera|Aerial Yam|l|10|0.5|||||e|4
Dioscorea cayennensis|Yellow Yam|l|10|0.5|||||e|4
Dioscorea deltoidea|Yam|l|3||9|10||||2
Dioscorea esculenta|Lesser Yam|l|3|0.5|||||e|4
Dioscorea japonica|Glutinous Yam|l|3||9|10||||4
Dioscorea kamoonensis||l|2.5||9|10||||2
Dioscorea tokoro||l|||9|10||||2
Dioscorea trifida|Cush Cush Yam|l|3|0.5|||||e|4
Dioscorea villosa|Wild Yam|l|3||9|10||||2
Dioscoreophyllum cumminsii|Serendipity Berry|l|1.8|0.2|||||e|4
Diospyros celebica|Indonesian Ebony|c|30|30|||||e|2
Diospyros conzattii|Zapote negro mont's|c|10|10|||||d|4
Diospyros crassiflora|Benin Ebony|c|15|12|||||e|
Diospyros digyna|Black Sapote|c|15|15|||||e|4
Diospyros ebenum|Ebony|c|20|20|||||e|1
Diospyros kaki|Persimmon|c|12|7|7|8|11|11|d|4
Diospyros lotus|Date Plum|u|9|6|7|7|10|11|d|5
Diospyros malabarica|Indian Persimmon|c|35|25|||||e|1
Diospyros mespiliformis|West African Ebony|c|20|20|||||e|4
Diospyros mun|Mun Ebony|c|15|15|||||e|
Diospyros quaesita|Calamander|c|30|20|||||e|
Diospyros tessellaria|Black ebony|c|15|15|||||e|2
Diospyros texanum|Black Persimmon|c|12|||||||2
Diospyros virginiana|American Persimmon|c|20||6|6|10|11|d|5
Dipcadi erythaeum|Snakeroot|t||||||||
Diphylleia cymosa|Umbrella Leaf|h|0.7|0.3|5|7||||
Diphylleia grayi||h|0.4||6|7||||1
Diphylleia sinensis|Umbrella Leaf|h|0.4||6|7||||
Diplachne fusca subsp. fascicularis|Bearded sprangletop|h|1|||||||4
Diplachne fusca subsp. uninervia|Mexican sprangletop|h|1|||||||4
Diplazium esculentum|Vegetable Fern|h|1|1|||||e|4
Diploglottis australis|Native Tamarind|u|8|||||||
Diplotaxis erucoides|White Wall Rocket|h|0.5||5|9||||2
Diplotaxis muralis|Wall Rocket|h|0.6||6|9||||3
Diplotaxis tenuifolia|Perennial Wall Rocket|h|0.6||5|9||||4
Diploterigium glaucum||h||||||||1
Diplotropis purpurea|Sucupira|c|25|20|||||e|
Dipsacus fullonum|Teasel|h|1.8||7|8||||
Dipsacus japonicus|Xu Duan|h|0.8||8|9||||1
Dipsacus mitis||h|1|||||||1
Dipsacus sativus|Fuller's Teasel|h|1.8||7|8||||
Dipterocarpus alatus|Apitong|c|30|20|||||e|
Dipterocarpus gracilis|Tagalog: Panao|c|50|35|||||e|
Dipterocarpus grandiflorus|Apitong|c|40|25|||||e|
Dipterocarpus kerrii|Kerr's Keruing|c|40|25|||||e|
Dipterostemon capitatus|Snake Lily|t|0.3|||||||4
Dipteryx odorata|Tonka Bean|c|30|20|||||e|3
Dirca occidentalis|Leather Wood|s|1.8||3|3|||d|
Dirca palustris|Leather Wood|s|1.8||3|3|||d|
Disphyma australe|Pig's Face|h|0.1|0.5||||||1
Disporopsis aspersa||h|0.5||5|6||||
Disporopsis longifolia||h|1||5|6||||
Disporum cantoniense||h|1|1|4|5||||2
Disporum sessile|Japanese Fairy Bells|h|0.6|1|4|5||||1
Disporum smilacinum||h|0.5||4|5||||2
Disporum trachycarpum|Fairybells|h|0.5|||||||2
Disporum viridescens||h|0.6||5|6||||1
Distichlis palmeri|Nipa. Palmer saltgrass|h|0.4|0.2||||||4
Distichlis spicata|Desert saltgrass|h|0.3|||||||2
Distylium racemosum|Isu Tree|s|2|3|3|4|||e|
Dittrichia viscosa|False yellowhead|h|0.5||9|10||||
Docynia delavayi||c|10|10|4|5|10|10|e|2
Docynia indica||u|4||4|5|9|11|e|2
Dodecatheon hendersonii|Sailor-Caps|h|0.3|0.1|4|6||||1
Dodonaea viscosa|Native Hops|s|3|1.5|||||e|2
Dorema ammoniacum|Ammoniacum|h|2.5|1||||||
Doronicum falconeri||h|0.5||5|5||||
Doronicum pardalianches|Great Leopard's Bane|h|1|1|5|7||||
Doronicum roylei||h|1.2|||||||
Dovyalis abyssinica|Abyssinian Gooseberry|s|6|6|||||e|4
Draba muralis|Wall Whitlow Grass|h|0.3||4|5||||1
Draba nemerosa||h|0.3|||||||1
Dracocephalum heterophyllum||h|0.3|||||||1
Dracocephalum moldavica|Moldavian Balm|h|0.3||7|8||||1
Dracocephalum parviflorum|American Dragonhead|h|0.7||7|8||||3
Drepanostachyum falcatum|Ringal|s|3.5||||||e|2
Drimys insipida|Brush Pepperbush|s|6|||||||
Drimys lanceolata|Mountain Pepper|s|4.5|2.5|4|5|9|10|e|3
Drimys winteri|Winter's Bark|s|7.5|6|1|6|||e|3
Drosera peltata|Sundew|h|0.3||||||e|
Drosera rotundifolia|Sundew|h|0.1|0.1|7|8|||e|1
Dryas octopetala|Swiss tea|s|0.1|1|6|7|||e|1
Drymaria cordata|West Indin Chickweed|h|0.6||7|8||||2
Dryopteris barbigera||h||||||||
Dryopteris blandfordii||h||||||||
Dryopteris carthusiana|Narrow Buckler Fern|h|1|0.5||||||2
Dryopteris crassirhizoma|Crown Wood-Fern|h|1|||||||1
Dryopteris cristata|Crested Wood Fern|h|0.5|0.4|||||e|
Dryopteris dilatata|Shield Fern|h|1.2|0.5||||||2
Dryopteris expansa|Spiny Wood Fern|h|0.4|0.5||||||2
Dryopteris filix-mas|Male Fern|h|1.2|1|||||e|2
Dryopteris fragrans|Fragrant Woodfern|h|0.2||||||e|1
Dryopteris marginalis|Marginal Woodfern|h|0.8|0.3|||||e|
Dryopteris odontoloma||h||||||||
Dryopteris oreades|Mountain Male Fern|h|0.6|0.5||||||
Dryopteris schimperiana||h||||||||
Dryopteris sieboldii||h|0.5|||||||1
Duboisia myoporoides|Corkwood|c|10|10||||||
Duchesnea chrysantha||h|0.1|1|5|10|7|10||2
Duchesnea filipendula||h|0.1|1|5|10|7|10||2
Duchesnea indica|Mock Strawberry|h|0.1|1|5|10|7|10|e|2
Dudleya edulis|Mission Lettuce|h|0.3||6|7|||e|3
Dudleya lanceolata|Lanceleaf Liveforever|h|0.3|||||||2
Dudleya pulverulenta|Chalk Lettuce|h|0.4|||||||2
Dudleya saxosa subsp. aloides|Panamint Rock Lettuce|s|0.3|||||||2
Dudleya saxosa subsp. collomiae|Gila Rock Lettuce|s|0.3|||||||2
Durio dulcis|Durian Marangang|c|30|25|||||e|4
Durio zibethinus|Durian|c|30|25|||||e|5
Dyera costulata|Hill Jelutong|c|50|30|||||d|
Dysoxylum acutangulum|Membalo|c|40|30|||||e|
Dysoxylum fraserianum|Australian rosewood|c|30|30|||||e|
Dysoxylum spectabile||u||||||||
Dysphania anthelmintica|Wormseed|h|1|1||||||2
Dyssodia papposa|Prairie dogweed or fetid marigold|h|0.3|||||||2
Ecballium elaterium|Squirting Cucumber|h|0.3|1|6|8||||
Echinacea angustifolia|Echinacea|h|1.2|0.5|7|8||||
Echinacea pallida|Cone Flower|h|1||8|9||||
Echinacea purpurea|Echinacea|h|1.2|0.5|7|8||||1
Echinocactus horizonthalonius|Eagleclaw Cactus.|s|0.3|||||||1
Echinocereus coccineus|Scarlet Hedgehog Cactus|s|0.3|||||||3
Echinocereus dasyacanthus|Spiny Hedgehog Cactus|s|0.6|||||||2
Echinocereus engelmannii|Engelmann's Hedgehog Cactus|s|0.3|||||||2
Echinocereus enneacanthus|Pitaya|s|0.4|||||||4
Echinocereus fendleri|Fendler's Hedgehog Cactus|s|0.3|||||||3
Echinocereus stramineus|Strawberry Cactus|s|0.4|||||||4
Echinocereus triglochidiatus|Kingcup or Claretcup Hedgehog Cactus|s|0.3|||||||4
Echinochloa colona|Jungle Rice|h|1||7|9|8|10||2
Echinochloa crus-galli|Barnyard Millet|h|1.2|0.2|7|9|8|10||3
Echinochloa frumentacea|Japanese Millet|h|1.8|0.2|7|9|9|10||3
Echinochloa muricata|Rough Barnyard Grass|h|1|||||||3
Echinochloa polystachya|Aleman Grass. German grass|h|2|0.3||||||
Echinocystis lobata|Wild Cucumber|h|8||7|9||||
Echinophora spinosa||h|0.5|||||||2
Echinops latifolius||h|0.5||7|9||||
Echinops ritro|Globe Thistle|h|0.5||6|8||||
Echinops setifer|Globe Thistle|h|1||7|9||||1
Echinops spinosissimus||h|0.8||6|8||||1
Echium plantagineum|Purple viper's-bugloss|h|0.8|||||||2
Echium vulgare|Viper's Bugloss|h|0.9|0.6|7|10||||1
Eclipta prostrata|Han Lian Cao|h|0.6|0.6|8|8||||1
Edgeworthia chrysantha|Oriental paperbush|s|2|2|2|4|||d|
Edgeworthia gardneri|Nepalese Paper Bush|s|2||2|4|||e|
Edgeworthia papyrifera|Paperbush|s|2.5|2|2|4|||d|1
Ehretia acuminata|Koda Tree|u|9||7|8|||d|2
Ehretia anacua|Anaqua|u|5||10|3|10|3|e|2
Ehretia dicksonii||c|10|10|7|8|||d|2
Ehretia ovalifolia||c|12||||||d|2
Eichhornia crassipes|Water Hyacinth|h|0.3||5|9||||2
Elaeagnus angustifolia|Oleaster|s|7|7|6|6|9|10|d|4
Elaeagnus commutata|Silverberry|s|3|1.5|5|5|7|9|d|3
Elaeagnus cordifolia||s|4|4|10|11|5|5|e|5
Elaeagnus formosana||s|||9|12|4|6|e|2
Elaeagnus fragrans||s|3||||||d|2
Elaeagnus glabra|Goat nipple|s|6||10|11|5|5|e|4
Elaeagnus gonyanthes||s|4||9|12|4|6|e|2
Elaeagnus latifolia|Bastard Oleaster|s|3|3|||||d|3
Elaeagnus macrophylla|Broad-leaved Oleaster|s|3|3|10|11|||e|5
Elaeagnus maritima||s|6||10|12|4|6|e|2
Elaeagnus montana||s|4||5|7|8|10|d|2
Elaeagnus multiflora|Goumi|s|3|2|4|5|7|7|d|5
Elaeagnus multiflora ovata|Goumi|s|3|2|4|5|7|7|d|5
Elaeagnus oldhamii||s|4||9|12|4|6|e|2
Elaeagnus orientalis|Trebizond Date|s|12|6|6|6|||d|4
Elaeagnus parvifolia|Autumn olive|s|4.5|3|5|6|9|11|d|4
Elaeagnus pungens|Elaeagnus|s|4|4|11|2|4|5|e|5
Elaeagnus pyriformis||s|||||||d|2
Elaeagnus thunbergii||s|3||9|12|4|6|e|2
Elaeagnus umbellata|Autumn Olive|s|4.5|4|5|6|9|11|d|4
Elaeagnus x ebbingei|Elaeagnus|s|5|5|10|1|4|5|e|5
Elaeagnus x reflexa|Turned-leaf Elaeagnus|s|4.5||10|12|4|5|e|3
Elaeagnus yoshinoi||s|5||5|5|8|8|d|2
Elaeis guineensis|African Oil Palm|c|15|5|||||e|5
Elaeis oleifera|American Oil Palm|u|4|3|||||e|3
Elaeocarpus cyaneus|Blueberry Ash|c|12|12|||||e|1
Elaeocarpus dentatus||c|18||||||e|2
Elaeocarpus hookerianus||u|||||||e|
Elaeocarpus lanceaefolius||u|||||||e|1
Elatostema cuneatum||h|0.3||6|7||||1
Elatostema dissectum||h|0.7||1|6||||1
Elatostema laetevirens||h|0.3|||||||1
Eleocharis dulcis|Chinese Water Chestnut|h|1|||||||4
Eleocharis palustris|Common Spike-Rush|h|0.6|1|5|7||||1
Eleusine coracana|Finger Millet|h|0.3||7|8|8|10||4
Eleusine indica|Wire Grass|h|0.5||7|8|8|10||3
Eleusine tocussa||h|0.8|||||||1
Eleutherococcus chiisanensis||s|||||||d|2
Eleutherococcus divaricatus||s|3.5||8|9|||d|2
Eleutherococcus gracylistylus|Wu Jia Pi|s|3||8|8|||d|1
Eleutherococcus innovans|Taka-No-Tsume|u|6||6|6|||d|1
Eleutherococcus japonicus||s|3||5|5|||d|1
Eleutherococcus senticosus|Siberian Ginseng|s|2||7|7|||d|2
Eleutherococcus seoulensis||s|||||||d|1
Eleutherococcus sessiliflorus||s|4.5||7|8|||d|2
Eleutherococcus sieboldianus|Ukogi|s|3|2.5|6|7|||d|3
Eleutherococcus spinosus||s|3||7|8|||d|2
Eleutherococcus trifoliatus||s|6||||||d|1
Elodea canadensis|Canadian Pondweed|h|||5|10||||
Elsholtzia ciliata|Crested latesummer mint|h|0.6||8|9||||2
Elsholtzia fruticosa|Ji Gu Chai|s|1.5||8|9|||d|1
Elsholtzia splendens|Shiny Elsholtzia|h|0.4|||||||
Elymus canadensis|Canadian Wild Rye|h|1|1|7|8|9|10||2
Elymus elymoides|Bottlebrush Squirreltail|h|0.5|||||||2
Elymus glauca|Blue Wild Rye|h|1|0.5|8|8|9|10||2
Elymus hispidus|Wild triga|h|0.8|0.4||||||4
Elymus multisetus|Big Squirreltail|h|0.8|||||||2
Elytrigia juncea|Sand Couch|h|0.6||7|9||||
Elytrigia repens|Couch Grass|h|0.6|1|6|9|8|9||3
Embelia ribes|False black pepper|l|15|0.3|||||e|3
Emex australis|Doublegee|h|0.1|0.5||||||1
Emilia coccinea|Tassel Flower|h|0.6|0.3|7|10||||2
Emilia sonchifolia|Cupid's Shaving Brush|h|0.6||7|10||||3
Eminium spiculatum||h|0.3||5|6||||1
Empetrum atropurpureum|Purple Crowberry|s|0.2||||||e|2
Empetrum eamesii|Rockberry|s|0.2|0.5|||||e|2
Empetrum eamesii hermaphroditum|Mountain Crowberry|s|0.3||3|3|||e|2
Empetrum nigrum|Crowberry|s|0.3|0.5|5|6|9|9|e|3
Empetrum rubrum||s|0.3|0.5|5|5|||e|2
Encelia farinosa|Brittle Bush|s|0.8||5|5|||d|
Encephalartos spp.|Bread trees|h|3|3|||||e|1
Enchylaena tomentosa|Ruby Saltbush|s|1||||||e|2
Ensete ventricosum|Ethiopian Banana|h|6|3|||||e|2
Entada phaseoloides|St. Thomas Bean|l|30|0.5|||||e|3
Entandrophragma angolense|Tiama Mahogany|c|50|30|||||d|1
Entandrophragma candollei|West African Cedar|c|50|30|||||d|
Entandrophragma cylindricum|Sapele Mahogany|c|50|30|||||d|
Entandrophragma utile|Sipo Mahogany|c|45|30|||||d|
Entelea arborescens|Corkwood Tree|s|6||5|5|||e|
Enterolobium cyclocarpum|Devil's Ear. Earpod tree|c|30|30|||||d|2
Ephedra altissima|High-climbing jointfir|s|||||||e|1
Ephedra americana andina||s|1.8||6|7|||e|2
Ephedra aspera|Southwestern Ephedra|s|1|||||||2
Ephedra californica|California Ephedra|s|1.5|||||||2
Ephedra ciliata||s|0.2|1|||||e|1
Ephedra distachya|Sea Grape|s|1|1|7|7|||e|2
Ephedra equisetina|Muzei Ma Huang|s|1.5|1|||||e|1
Ephedra fragilis||s|1.8||||||e|2
Ephedra gerardiana|Ma Huang|s|0.6|2|||||e|2
Ephedra intermedia|Zhong Ma Huang|s|1||||||e|1
Ephedra major|Ma Huang|s|2|1|||||e|1
Ephedra nevadensis|Mormon Tea|s|1.2||4|6|||e|3
Ephedra pachyclada||s|||||||e|2
Ephedra sinica|Ma Huang|s|0.4||5|6|8|9|e|1
Ephedra torreyana|Mexican Tea|s|1||4|5|||e|2
Ephedra triandra||s|||||||e|1
Ephedra trifurca|Longleaf Jointfir|s|2||3|5|||e|2
Ephedra viridis|Mormon Tea. Green Ephedra.|s|1.8||4|5|||e|2
Epifagus virginiana|Beechdrops|h||||||||
Epigaea asiatica||s|0.1|0.5|4|5|||e|1
Epigaea repens|Mayflower|s|0.1|0.3|4|5|||e|2
Epilobium angustifolium|Willow Herb|h|1.7|1|7|9||||3
Epilobium coloratum|Purpleleaf willowherb|h|0.8|||||||1
Epilobium glabellum||h|0.2|0.2|7|8|||e|1
Epilobium hirsutum|Codlins And Cream|h|2||7|9||||2
Epilobium latifolium|River Beauty|h|0.4|0.4|7|7||||3
Epilobium macranthum||h||||||||1
Epilobium palustre|Marsh Willow Herb|h|0.4|||||||1
Epilobium parviflorum|Codlins And Cream|h|0.6||7|8||||2
Epilobium pyrricholophum||h|0.8||7|10||||1
Epilobium tetragonum|Square-Stemmed Willow Herb|h|0.6||7|8||||1
Epimedium grandiflorum|Barrenwort|h|0.4|0.3|5|6||||2
Epimedium koreanum|Korean Epimedium|h|0.3||5|6||||
Epimedium sagittatum|Yin Yang Huo|h|0.5|0.4|5|6||||2
Epixiphium wislizeni|Snapdragon Vine|l|3|||||||1
Equisetum arvense|Field Horsetail|h|0.6|||||||2
Equisetum fluviatile|Swamp Horsetail|h|1.2|||||||2
Equisetum hyemale|Tall Horsetail|h|1|||||||2
Equisetum laevigatum|Smooth Horsetail|h|0.9|||||||2
Equisetum palustre|Marsh Horsetail|h|0.6|||||||
Equisetum pratense|Meadow Horsetail|h|0.6|||||||2
Equisetum scirpoides|Dwarf scouring rush|g|0.2|0.2|||||e|2
Equisetum sylvaticum|Wood Horsetail|h|0.6|||||||1
Equisetum telmateia|Giant Horsetail|h|2||3|3||||1
Equisetum variegatum|Variegated Horsetail|h|0.6|1||||||
Eragrostis caroliniana|Tufted lovegrass|h|0.5|||||||1
Eragrostis cilianensis|Gray Love Grass|h|0.8|||||||3
Eragrostis curvula|Weeping Love Grass|h|1.2||8|10|||e|1
Eragrostis mexicana|Mexican Love Grass|h|0.8|||||||3
Eragrostis pilosa|Soft Love Grass|h|0.6||8|9||||1
Eragrostis tef|Tef|h|1||8|9|9|10||3
Erechtites hieraciifolia|American Fireweed|h|2|||||||
Eremalche exilis|White Fivespots|h|0.3|||||||2
Eremophila fraseri|Burra|h|3|3|||||e|
Eremophila longifolia||s|6|||||||
Eremophila maculata|Spotted Emubush|s|2||||||e|
Eremurus anisopterus||h|0.6||7|8||||
Eremurus aucherianus||h||||||||1
Eremurus olgae||h|2|1|7|9||||
Eremurus regelii||h|1.8||4|5||||
Eremurus robustus||h|3|1|6|6||||1
Eremurus spectabilis|Foxtail Lily|h|1|0.6|6|6||||2
Eremurus stenophyllus aurantiacus|Foxtail Lily|h|1.5|0.6|7|8||||1
Erica cerinthoides|Fire Heath|s|1.5||5|10|||e|1
Erica tetralix|Bog Heather|s|0.3|0.5|6|10|||e|
Erica vagans|Cornish Heath|s|0.8|0.8|7|11|||e|
Erica x darleyensis|Darley Dale Heath|s|0.6|1|11|5|||e|
Erica x veitchii||s|1.8|1|2|4|||e|
Ericameria nauseosa|Rubber Rabbitbrush|s|2|2|||||e|1
Ericameria nauseosa ssp. consimilis|Gray Rabbitbrush|s|1|||||||1
Ericameria nauseosa ssp. nauseosa|Chamisa|s|1|||||||1
Ericameria nauseosa var. bigelovii|Bigelow’s Gray Rabbitbrush|s|1|||||||1
Ericameria nauseosa var. graveolens|Rubber Rabbitbrush|s|1.5|||||||1
Ericameria parishii|Heath Goldenrod|s|1||||||e|1
Erigenia bulbosa|Harbinger Of Spring|h|0.2||2|4||||2
Erigeron acer||h|0.5|||||||1
Erigeron affinis||h||||||||
Erigeron annuus|Annual Fleabane|h|1|||||||1
Erigeron bulbosa||h||||||||1
Erigeron glaucus|Beach Aster|h|0.3|0.2|5|8|||e|
Erigeron philadelphicus|Philadelphia Fleabane|h|0.7|0.3|7|8||||
Erigeron pulchellus|Robin’s plantain|h|0.6|0.6||||||
Eriobotrya japonica|Loquat|u|9|5|11|3|4|6|e|4
Eriocaulon cinereum|Ashy pipewort|h||||||||
Eriochloa aristata|Bearded Cupgrass|h|1|||||||3
Eriodictyon angustifolium|Narrowleaf Yerba Santa|s|1.7|||||||3
Eriodictyon californicum|Yerba Santa|s|2.3|2|7|8|||e|2
Eriodictyon trichocalyx|Hairy Yerba Santa|s|2||||||e|2
Eriogonum alatum|Winged Buckwheat|h|0.8||7|10||||2
Eriogonum atrorubens|Red Wild Buckwheat|h|1||7|10||||1
Eriogonum baileyi|Bailey’s Buckwheat|h|0.5|||||||2
Eriogonum cernuum|Nodding Buckwheat|h|0.6|||||||2
Eriogonum corymbosum|Crispleaf Buckwheat|s|0.3||7|8|||e|1
Eriogonum davidsonii|Davidson’s Buckwheat|h|0.4|||||||2
Eriogonum inflatum|Desert trumpet|h|0.6||8|10||||2
Eriogonum jamesii|Antelope Sage|h|0.3|0.5|8|9||||
Eriogonum latifolium|Seaside Buckwheat|h|0.6||8|9||||2
Eriogonum longifolium|Longleaf Buckwheat|h|1||6|10||||1
Eriogonum microthecum|Slender Buckwheat|s|0.3|1|7|8|||e|1
Eriogonum plumatella|Yucca Buckwheat|s|1|||||||2
Eriogonum pusillum|Yellow Turbans|h|0.2|||||||2
Eriogonum racemosum|Redroot Buckwheat|h|0.6|||||||2
Eriogonum rotundifolium|Roundleaf Buckwheat|h|0.3|||||||1
Eriogonum wrightii|Shrubby Buckwheat|s|1.2|||||||2
Eriophorum angustifolium|Cotton Grass|h|0.6|1|5|6||||2
Eriophorum gracile|Cotton Grass|h|0.5||6|7||||2
Eriophyton wallichii|Mian Shen|h|0.2||7|9||||
Erodium cicutarium|Redstem Filaree|h|0.3||6|9||||4
Erodium cicutarium bipinnatum||h|||6|9||||2
Erodium crinitum|Crowfoot|h||||||||1
Erodium hirtum||h|0.3|||||||1
Erodium jacquinianum||h||||||||1
Erodium malacoides|Oval Heron's Bill|h|||7|7||||2
Erodium moschatum|Musk Storksbill|h|0.5||7|8||||2
Erodium stephanianum||h|0.6|||||||
Erodium texanum|Texas Filaree|h|0.3|||||||3
Erophila verna|Whitlow Grass|h|0.2||3|6||||1
Eruca vesicaria|Wild Rocket|h|0.6|||||||4
Eruca vesicaria sativa|Rocket|h|0.6|0.3|5|8||||4
Erucaria hispanica||h||||||||2
Eryngium aquaticum|Button Snakeroot|h|1.2||7|8|||e|
Eryngium campestre|Field Eryngo|h|0.6|0.5|7|8||||2
Eryngium caucasicum||h|1|||||||
Eryngium creticum|Eryngo|h|0.6|||||||1
Eryngium graecum||h||||||||2
Eryngium maritimum|Sea Holly|h|0.5|0.4|7|10|||e|3
Eryngium pandanifolium||h|2.5||7|8||||
Eryngium planum|Plains eryngo|h|0.7|0.4|7|8||||
Eryngium ternatum||h|0.6|||||||
Eryngium viride||h||||||||1
Eryngium yuccifolium|Button Eryngo|h|1|0.5|7|9|||e|
Erysimum capitatum|Coastal Wallflower|h|0.6||7|8||||
Erysimum cheiranthoides|Wormseed Mustard|h|1||7|8||||
Erysimum cheiri|Wallflower|h|0.5||4|6|||e|
Erysimum diffusum|Diffuse wallflower|h|1.2|||||||
Erysimum hieraciifolium|European wallflower|h|0.6||7|8||||2
Erysimum repandum|Bushy Wallflower|h|0.6||5|6||||
Erysimum x allionii|Siberian Wallflower|h|0.3||5|6||||
Erythrina acanthocarpa||s|2||7|9|||d|
Erythrina crista-galli|Coral Tree|s|3|2|7|9|||d|
Erythrina edulis|Balu. Andean tree bean|c|10|10|||||d|3
Erythrina fusca|Coral Bean|c|15|12|||||d|2
Erythrina herbacea|Cardinal Spear|h|1||7|9||||1
Erythrina humeana|Dwarf Kaffirboom|s|4||7|9|||d|
Erythrina poeppigiana|Mountain Immortelle. Madre de Cacao|c|25|25|||||d|1
Erythrina sandwicensis|Wiliwili|c|10|10|||||d|
Erythrina subumbrans|Dadap. December tree|c|20|20|||||d|2
Erythrina verna|Mulungu|c|12|12|||||d|
Erythrina x bidwillii|Bidwill's Coral Bean|s|4|2.5|7|9|||d|
Erythrina zeyheri|Prickly Cardinal|s|1||7|9|||d|
Erythronium albidum|White Trout-Lily|t|0.1||3|4||||3
Erythronium albidum mesochoreum|Prairie Trout Lily|t|0.1||3|4||||3
Erythronium americanum|Trout Lily|t|0.2|0.1|3|4||||4
Erythronium californicum|Fawn Lily|t|0.3|0.1|4|5||||2
Erythronium citrinum|Pale Fawn Lily|t|0.3||4|5||||2
Erythronium dens-canis|Dog's-Tooth Violet|t|0.2|0.1|4|6||||3
Erythronium grandiflorum|Yellow Fawn Lily|t|0.3|0.1|4|4|5|6||3
Erythronium helenae|Mt. St. Helena Fawm Lily|t|0.3||4|5||||2
Erythronium hendersonii|Henderson's Fawn Lily|t|0.3|0.1|4|5||||2
Erythronium howellii|Howell's Fawn Lily|t|0.3||4|5||||2
Erythronium japonicum|Katakuri|t|0.2||3|4||||4
Erythronium montanum|Avelanche Lily|t|0.3||4|5||||2
Erythronium multiscapideum|Adderstongue|t|0.3||4|5||||2
Erythronium oregonum|Giant White Fawnlily|t|0.5|0.1|4|5||||2
Erythronium purpurascens|Avelanche Lily|t|0.3||4|5||||2
Erythronium revolutum|Pink Fawn Lily|t|0.3|0.2|4|5||||3
Erythronium tuolumnense|Tuolumne Fawn Lily|t|0.3|0.2|4|5||||2
Erythrophleum ivorense|Ordealtree|c|30|25|||||d|1
Erythrophleum suaveolens|Erun|c|20|15|||||e|
Erythroxylum coca|Coca|s|1.5|1.5|||||e|1
Escallonia laevis|Escallonia|s|2||7|8|||e|
Escallonia pulverulenta|Escallonia|s|3.5||8|9|||e|
Escallonia rosea|Escallonia|s|3||6|8|||e|
Escallonia rubra|Escallonia|s|3.5||6|10|||e|
Escallonia rubra macrantha|Escallonia|s|3.5|3|6|10|||e|
Escallonia species|Escallonia|s|||||||e|
Escallonia x exoniensis|Escallonia|s|5||7|9|||e|
Eschscholzia californica|Californian Poppy|h|0.3|0.2|7|9||||1
Escontria chiotilla|Chiotilla|h|7|4|||||e|4
Esenbeckia leiocarpa|Brazilian Boxwood|c|25|20|||||e|
Eucalyptus brassiana|Cape York red gum|c|20|18|||||e|
Eucalyptus caesia|Gungurru|c|10||||||e|2
Eucalyptus camaldulensis|Red River Gum|c|30|20|||||e|1
Eucalyptus citriodora|Lemon-Scented Gum|c|45||7|8|||e|1
Eucalyptus coccifera|Mt. Wellington Peppermint|c|15|6|7|8|||e|
Eucalyptus delegatensis|Alpine ash|c|40|25|||||e|
Eucalyptus dumosa|Water Mallee|u|7||||||e|1
Eucalyptus globulus|Tasmanian Blue Gum|c|55|15|7|8|||e|1
Eucalyptus gomphocephala|Tuart. Tuart Gum|c|40|25|||||e|
Eucalyptus grandis|Flooded Gum|c|50|40|||||e|
Eucalyptus gummifera|Red Bloodwood|c|15||||||e|1
Eucalyptus gunnii|Cider Gum|c|30|6|7|8|||e|3
Eucalyptus johnstonii|Yellow Gum|c|60||||||e|
Eucalyptus largiflorens|Black Box|c|18||||||e|1
Eucalyptus leucoxylon|Yellow Gum|c|15||||||e|1
Eucalyptus macrorhyncha|Red Stringybark|c|45||||||e|1
Eucalyptus melliodora|Yellow Box|c|30||||||e|
Eucalyptus microcorys|Tallow Wood|c|45||||||e|
Eucalyptus microtheca|Coolabah|c|15|10|||||e|2
Eucalyptus obliqua|Messmate|c|60||||||e|
Eucalyptus pauciflora|Cabbage Gum|c|12|6|7|8|||e|
Eucalyptus pauciflora niphophila|Snow Gum|u|6|3.5|5|10|||e|
Eucalyptus perriniana|Spinning Gum|u|6|4.5|7|8|||e|
Eucalyptus piperita|Sydney Peppermint|c|18||||||e|
Eucalyptus polybractea|Blue Mallee|u|6||||||e|1
Eucalyptus punctata|Grey Gum|c|30||||||e|1
Eucalyptus racemosa|Snappy Gum|u|||||||e|
Eucalyptus regnans|Mountain Ash|c|75||||||e|
Eucalyptus robusta|Swamp Mahogany|c|30|20|||||e|
Eucalyptus sideroxylon|Red Ironbark|c|30||||||e|
Eucalyptus tereticornis|Forest Red Gum|c|35|20|||||e|2
Eucalyptus urnigera|Urn tree|c|15|12|||||e|
Eucalyptus urophylla|Timor White Gum|c|40|25|||||e|
Eucalyptus viminalis|Manna Gum|c|30|15|7|8|||e|3
Eucalyptus youmanii||u|||||||e|1
Euchresta japonica||s|||||||e|
Euclea divinorum|Magic Guarri|u|8|8|||||e|2
Eucommia ulmoides|Gutta-Percha|c|12|8|4|4|||d|1
Eucryphia cordifolia|Ulmo|c|20|8|8|8|||e|
Eucryphia lucida|Leatherwood|c|10|4|6|7|||e|
Eucryphia moorei|Stinkwood|c|20||8|9|||e|
Eucryphia x nymansensis|Nymans Eucryphia. Nymansay|s|10|6|8|8|||e|
Eugeissona utilis|Stilt-root Palm. Wild Borneo sago palm|c|12|12|||||e|2
Eugenia brasiliensis|Grumichama|s|8|8|||||e|4
Eugenia uniflora|Brazil Cherry|s|6|3|||||e|4
Eulaliopsis binata|Babui|h|0.6|0.1|||||e|
Euodia daniellii||c|15||6|6|||d|2
Euodia fraxinifolia||c|15||||||d|2
Euodia lepta||u|||||||d|
Euodia officinalis||s|5||||||d|
Euodia ruticarpa|Wu Zhu Yu|c|10||||||d|
Euonymus alatus|Winged Spindle Tree|s|2|3|7|8|10|10|d|1
Euonymus alatus apterus|Winged Spindle Tree|s|2|3|7|8|10|10|d|1
Euonymus americanus|Strawberry Bush|s|2.5||6|6|||d|
Euonymus atropurpureus|Wahoo- Indian Arrow Wood - Burning Bush|s|2.5||6|6|10|10|d|1
Euonymus crenulatus||s|||||||d|
Euonymus europaeus|Spindle Tree|s|6||5|6|||d|1
Euonymus fimbriatus||s|4.5||||||d|
Euonymus fortunei|Winter Creeper|l|4.5|10|7|7|||e|
Euonymus hamiltonianus|Hamilton's spindletree|s|9||5|6|||d|1
Euonymus hamiltonianus maackii||s|6||6|6|||d|1
Euonymus hamiltonianus sieboldianus||s|6|6|5|6|||d|1
Euonymus japonicus|Japanese Spindle Tree|s|4.5|2|5|6|||e|1
Euonymus latifolius||s|3|3|5|5|||d|
Euonymus lucidus||u|6||5|5|||e|
Euonymus macropterus||s|4||5|5|||d|1
Euonymus miyakei||s|||||||d|1
Euonymus oxyphyllus||u|2.5|2.5|5|5|||d|1
Euonymus sachalinensis|Euonymus|s|3.5||||||d|1
Euonymus tanakae||u|4||5|6|||e|1
Euonymus thunbergianus||s|3||5|6|||d|1
Euonymus tingens||u|4.5||5|6|||e|
Euonymus verrucosus||s|2.5||5|6|||d|
Eupatorium cannabinum|Hemp Agrimony|h|1.5|1|7|9||||
Eupatorium capillifolium|Dogfennel|h|3|||||||
Eupatorium chinense||h|1.8|||||||1
Eupatorium compositifolium|Yankeeweed|h||||||||
Eupatorium hyssopifolium|Hyssopleaf thoroughwort|h|0.6||8|9||||
Eupatorium japonicum|Pei Lan|h|2|||||||1
Eupatorium lindleyanum||h|1||9|10||||
Eupatorium maculatum|Joe Pye Weed|h|1.5||7|9||||
Eupatorium perfoliatum|Thoroughwort|h|1.2||7|9||||
Eupatorium purpureum|Gravel Root|h|2|1|8|10||||1
Euphorbia abyssinica|Candelabra Spurge|u|7.5|5|||||e|
Euphorbia antisyphilitica|Candelilla|s|1||||||e|2
Euphorbia corollata|Wild Spurge|h|1||7|10||||
Euphorbia drummondii|Caustic Weed|h|0.2|1||||||
Euphorbia esula|Leafy Spurge. Green spurge|h|1|0.4||||||
Euphorbia helioscopia|Madwoman's Milk|h|0.4||5|10||||1
Euphorbia hirta|Asthma Weed|h|0.3|0.3||||||1
Euphorbia humifusa||h|0.2|||||||1
Euphorbia intisy|Intisy|s|5|3|||||e|
Euphorbia ipecacuanhae|American Ipec|h||||||||
Euphorbia lactea|Mottled Spurge|s|5|3|||||e|
Euphorbia lathyris|Caper Spurge|h|1||5|6|7|8||1
Euphorbia marginata|Mountain Snow|h|0.6|0.3|9|9||||1
Euphorbia neriifolia|Fleshy spurge|s|4|3|||||e|2
Euphorbia pekinensis|Da Ji|h|0.6||5|7||||
Euphorbia serpyllifolia|Thymeleaf Sandmat|h|0.3|||||||2
Euphorbia sieboldiana||h|0.3||4|7||||1
Euphorbia tetragona|Naboom|c|10||||||e|1
Euphorbia thomsoniana||h||||||||
Euphorbia tirucalli|African Milkbush|s|5|5|||||e|
Euphrasia officinalis|Eyebright|h|0.2|0.1|7|9||||1
Euplassa cantareirae|Louro Faja|c|20|20|||||e|
Eupomatia laurina|Bolwarra|s|6||||||e|2
Euptelea pleiosperma||u|9||5|5|||d|1
Euptelea polyandra|Euptelea|u|8|6|5|5|||d|1
Eurya acuminata||u|3|3|5|5|||e|
Eurya chinensis||u|2.5||5|5|||e|2
Eurya japonica||u|3|3|5|5|||e|1
Eurya symplocina||u|||5|5|||e|
Euryale ferox|Foxnut|h|1|3||||||3
Eurybia divaricata|White wood aster|h|0.9|0.9|||||d|2
Euscaphis japonica||s|3.5||5|5|||d|1
Eustrephus latifolius|Wombat Berry|l|5||6|6||||3
Euterpe edulis|Jucara Palm|c|30|5|||||e|5
Euterpe oleracea|Acai|c|25|5|||||e|5
Exocarpus aphyllus||s|3||||||e|2
Exocarpus bidwillii||s|1||||||e|2
Exocarpus cupressiformis|Native Cherry|s|4||||||e|2
Exocarpus latifolius||s|||||||e|2
Exocarpus nanus||s|||||||e|2
Exocarpus odoratus||h||||||||
Exocarpus sparteus||h||||||||
Exocarpus strictus|Pale Ballart|s|4||||||e|2
Exocarpus syrticola|Coast Ballart|h||||||||
Fabiana imbricata|Pichi|s|2.5|2.5|||||e|
Fagopyrum dibotrys|Perennial Buckwheat|h|1|2|9|9||||4
Fagopyrum esculentum|Buckwheat|h|1.5|0.3|7|9|8|10||4
Fagopyrum spp.|Perennial Buckwheat|h|1|1||||||4
Fagopyrum tataricum|Tartarian Buckwheat|h|0.8||7|9||||3
Fagraea fragrans|Ironwood|c|25|20|||||e|
Fagus crenata|Japanese Beech|c|35||||||d|2
Fagus grandifolia|American Beech|c|10|10|4|5|10|11|d|2
Fagus japonica|Japanese Beech|c|22||||||d|2
Fagus longipetiolata||c|22||4|6|9|11|d|2
Fagus lucida||c|15||4|6|10|11|d|2
Fagus orientalis|Oriental Beech|c|20|15|||||d|2
Fagus sylvatica|Beech|c|30|15|4|5|9|10|d|4
Faidherbia albida|White Acacia. White-thorn. Apple ring acacia|c|25|35|||||d|1
Falcataria moluccana|Batai|c|35|30||||||
Fallugia paradoxa|Apache Plume|s|2.5|3|7|8|||d|
Farfugium japonicum|Leopard Plant|h|0.8||11|12|||e|1
Fargesia nitida|Fountain Bamboo|s|4|2|||||e|
Fedia cornucopiae||h|0.2||7|7||||2
Ferocactus acanthodes subsp. acanthodes|California Barrel Cactus|s|0.6|||||||3
Ferocactus emoryi|Emory’s Barrel Cactus|s|0.9|||||||2
Ferocactus hamatacanthus|Texas Barrel Cactus|s|0.6|||||||1
Ferocactus viridescens|San Diego Barrel Cactus|s|0.2|||||||1
Ferocactus wislizeni|Arizona Barrel Cactus|s|1.2|||||||3
Ferula assa-foetida|Asafoetida - Devil's Dung. Hing (Indian)|h|2|1.5|7|7||||3
Ferula caspica||h|0.3||6|7||||
Ferula communis|Giant Fennel|h|2.5|1|6|6||||1
Ferula conocaula||h|||5|6||||
Ferula foetida|Asafoetida|h|1|1.5|7|7||||2
Ferula gummosa|Galbanum|h|1|1|5|6||||2
Ferula karelinii||h|0.6||6|7||||1
Ferula longifolia||h||||||||1
Ferula marmarica||h||||||||
Ferula moschata|Musk Root|h|2.5||7|8||||
Ferula narthex|Ferula|h|2.5||7|7||||2
Ferula persica||h|1||5|7||||
Ferula schair||h|1|||||||
Ferula szowitziana||h|0.6|||||||
Ferula tingitana||h|2|1|6|6||||
Festuca brachyphylla|Alpine Fescue|h|0.3|||||||2
Festuca conferta||h||||||||1
Festuca ovina|Sheep's Fescue|h|0.3||5|6||||1
Festuca pratensis|Meadow fescue|h|1|0.5|||||e|1
Fibigia clypeata||h|0.6|0.3|6|6||||2
Ficus annulata|Huan wen rong|c|25|20|||||e|2
Ficus carica|Fig|u|6|6|6|9|8|9|d|4
Ficus coronata|Sandpaper Fig|c|12|4||||||3
Ficus elastica|Rubber Plant. India Rubber Tree|c|50|50|||||e|2
Ficus macrophylla|Moreton Bay Fig|c|35||||||e|1
Ficus palmata|Wild Fig|u|9||6|9|8|8|d|2
Ficus racemosa|Cluster Fig|c|12|12|||||d|3
Filipendula kamtschatica||h|2|2|7|7||||2
Filipendula multijuga||h|1.2||7|8||||1
Filipendula rubra|Queen Of The Prairie|h|2.5|1.3|7|8||||
Filipendula ulmaria|Meadowsweet|h|1.2|0.4|6|8||||3
Filipendula vestita||h|0.8||6|8||||
Filipendula vulgaris|Dropwort|h|0.8|0.4|5|8||||2
Fimbristylis sub-bispicata||h|0.6|||||||
Firmiana simplex|Chinese Parasol Tree|c|15|10|7|7|||d|1
Fitzroya cupressoides|Alerce|c|10|6|||||e|
Flemingia macrophylla|Enoki-mame|s|3|3|||||d|1
Foeniculum vulgare|Fennel|h|1.5|1|8|10|9|10|e|5
Foeniculum vulgare azoricum|Florence Fennel|h|1.5||8|10|9|10||3
Foeniculum vulgare dulce|Sweet Fennel|h|1.5||8|10|9|10||4
Fontanesia phillyreoides fortunei|Xue Liu|s|3||6|7|||d|
Forestiera acuminata|Swamp Privet|s|3||3|4|7|7|d|1
Forestiera neomexicana|Wild Olive|s|3||4|5|7|9|d|2
Forestiera pubescens var. pubescens|Desert Olive|s|3|||||||2
Forsythia suspensa|Lian Qiao|s|5|5|3|4|||d|1
Forsythia viridissima|Golden Bells|s|2.5||4|4|||d|
Forsythia x intermedia|Golden Bell|s|2.5|2.5|3|4|||d|
Fortunella japonica|Round Kumquat|s|2.5||||||e|3
Fortunella margarita|Oval Kumquat|s|3||||||e|3
Fouquieria splendens|Ocotillo. Coach whip|s|6|4|||||d|2
Fragaria|Strawberry|h|0.2|1|5|11|6|11||3
Fragaria bracteata|Woodland Strawberry|h|0.3||4|5|6|7||5
Fragaria californica|Californian Strawberry|h|0.3||4|5|6|7||2
Fragaria chiloensis|Beach Strawberry|h|0.3||4|5|6|7||3
Fragaria daltoniana||h|0.3||5|6|6|7||2
Fragaria iinumae|Strawberry|h|0.3||4|5|6|7||2
Fragaria moschata|Hautbois Strawberry|h|0.5||4|7|6|8||3
Fragaria nilgerrensis||h|0.2||4|7|6|8||2
Fragaria nipponica||h|0.3||4|5|6|7||2
Fragaria nubicola|Indian Strawberry|h|0.2|1|4|5|6|7||2
Fragaria orientalis||h|0.2||4|5|6|7||3
Fragaria ovalis|Rocky Mountain Strawberry|h|0.2||4|5|6|7||3
Fragaria vesca|Wild Strawberry|h|0.3||4|5|6|7||3
Fragaria vesca 'Semperflorens'|Alpine Strawberry|h|0.3|0.3|5|11|6|11||5
Fragaria virginiana|Scarlet Strawberry|h|0.3||4|5|6|7||3
Fragaria virginiana subsp. glauca|Grayleaf Strawberry|h|0.2|||||||5
Fragaria viridis|Green Strawberry|h|0.3||4|5|6|7||3
Fragaria x ananassa|Strawberry|h|0.3||5|7|6|8||5
Frasera caroliniensis|American Columbo|h|2.5||7|8||||
Frasera speciosa|Green Gentian|h|1.5||7|8||||1
Fraxinus americana|White Ash|c|25|15|4|5|||d|1
Fraxinus angustifolia|Narrow-Leaved Ash|c|25|12|4|5|||d|1
Fraxinus bungeana|Xiao Ye Qin|s|5||5|6|||d|
Fraxinus chinensis rhynchophylla|Hua Qu Liu|c|25||6|6|||d|
Fraxinus excelsior|Ash|c|30|20|4|5|9|1|d|2
Fraxinus floribunda|Himalayan Ash|c|40||6|7|||d|2
Fraxinus hookeri||u|||||||d|
Fraxinus latifolia|Oregon Ash|c|20||4|4|||d|
Fraxinus longicuspis||u|8||4|5|||d|
Fraxinus nigra|Black Ash|c|25||||||d|
Fraxinus ornus|Manna Ash|u|9|6|5|5|||d|3
Fraxinus pennsylvanica|Red Ash|c|20|20|5|5|||d|1
Fraxinus quadrangulata|Blue Ash|c|20||4|4|||d|
Fraxinus sieboldiana|Ash|u|8||6|6|||d|
Fraxinus texensis|Texas White Ash|c|12|10|4|5|||d|
Fraxinus velutina|Arizona Ash|c|12|8|4|4|||d|
Fraxinus xanthoxyloides||u|6||||||d|
Fremontodendron californicum|Flannel Flower|s|6|4|5|7|||e|
Fritillaria affinis|Chocolate Lily|t|0.6||4|5||||3
Fritillaria atropurpurea|Purple Fritillary|t|0.6|0.1|4|5||||3
Fritillaria camschatcensis|Kamchatka Lily|t|0.5|0.1|5|5||||4
Fritillaria cirrhosa|Chuan Bei Mu|t|0.5|0.1|4|5||||2
Fritillaria imperialis|Crown Imperial|t|1|0.3|4|4||||2
Fritillaria meleagris|Snakehead Fritillary|t|0.3|0.1|4|5||||
Fritillaria pallidiflora|Pale-Flowered Fritillary|t|0.6|0.1|5|6||||
Fritillaria pudica|Yellow Fritillary|t|0.2|0.1|4|5||||3
Fritillaria roylei||t|0.6||4|5||||
Fritillaria sewerzowii||t|0.3|0.1|3|7||||
Fritillaria thunbergii|Zhe Bei Mu|t|0.6||3|5||||2
Fritillaria verticillata||t|0.6|0.1|3|5||||2
Fuchsia alpestris||s|2||||||d|
Fuchsia boliviana|Bolivian fuchsia|s|3.5|1|6|9|8|10|e|3
Fuchsia coccinea|Scarlet fuchsia|s|3.5||6|9|8|10|d|4
Fuchsia colensoi||s|10||7|9|||d|2
Fuchsia corymbiflora|Peruvian Fuschia|s|3.6||7|9|||d|3
Fuchsia denticulata||s|4|4|||||d|3
Fuchsia excorticata|Konini|s|10||5|6|||d|2
Fuchsia fulgens||s|1.2|1|7|9|||d|3
Fuchsia hemsleyana||s|2||7|10|8|10|d|3
Fuchsia magellanica|Fuchsia|s|3.6|2|7|10|||d|2
Fuchsia microphylla||s|1.8||9|10|||d|3
Fuchsia paniculata|Shrubby fuchsia|s|8||||||d|2
Fuchsia procumbens|Trailing Fuchsia|s|0.2|0.6|7|9|||d|2
Fuchsia species||s|2|1|8|10|||d|3
Fuchsia splendens|Platanillo|s|2|1|6|11|||d|4
Fumaria officinalis|Fumitory|h|0.3|0.3|5|9||||1
Funastrum crispum|Wavyleaf Milkvine|l|2|||||||1
Funastrum cynanchoides|Climbing Milkvine|l|2|||||||2
Funastrum hirtellum|Hairy Milkvine|l|1.2|||||||1
Funtumia elastica|West African Rubber Tree. Lagos silk rubber|c|25|18|||||e|
Furcraea acaulis|Cocuiza|h|1.5|1.5|||||e|
Furcraea andina|Pacpa|h|2.5|1.5||||||1
Furcraea cabuya|Cabuya|h|2|2|||||e|
Furcraea foetida|Mauritius Hemp|h|2|2|||||e|
Furcraea hexapetala|Fique|h|1|1|||||e|
Gagea lutea|Yellow Star Of Bethlehem|t|0.2||3|5||||1
Gaillardia pinnatifida|Blanket Flower|h|0.4||7|9||||1
Gaillardia x grandiflora|Blanket flower|g|0.3|0.5||||||1
Galactites tomentosa||h|0.5||7|7||||1
Galanthus nivalis|Snowdrop|t|0.2|0.1|2|3||||
Galax urceolata|Beetleweed|h|0.2|0.3|6|7|||e|
Galega officinalis|Goat's Rue|h|1.2|0.8|6|7||||2
Galeopsis bifida|Splitlip hempnettle|h|1||7|9||||
Galeopsis ladanum|Broadleaf Hemp Nettle|h|0.6||7|10||||
Galeopsis segetum|Downy Hemp Nettle|h|0.6||7|10||||
Galeopsis speciosa|Large Flowered Hemp Nettle|h|1||7|9||||
Galeopsis tetrahit|Common Hemp Nettle|h|1||7|9||||
Galinsoga parviflora|Gallant Soldier|h|0.5||5|10||||4
Galium aparine|Cleavers|h|1|3|6|8||||3
Galium boreale|Northern Bedstraw|h|0.5||7|8||||2
Galium gracile||h|0.2|0.5||||||1
Galium mollugo|Hedge Bedstraw|h|1.2|0.6|6|9||||1
Galium odoratum|Sweet Woodruff|h|0.2|0.5|5|7||||3
Galium spurium|False Cleavers|h|0.8||7|7||||1
Galium tinctorium|Threepetal Bedstraw|h||||||||
Galium triflorum|Fragrant Bedstraw|h|0.6|||||||1
Galium verum|Lady's Bedstraw|h|0.6|1|7|8|8|9||3
Garcinia brasiliensis|Bacupari|u|6|5|||||e|4
Garcinia gardneriana|Bacupari|u|8|6|||||e|4
Garcinia hanburyi|Siam gamboge. Hanbury's garcinia|c|15|15|||||e|
Garcinia kola|Bitter Kola|c|12|10|||||e|3
Garcinia madruno|Madruno|c|10|8|||||e|4
Garcinia mangostana|Mangosteen|c|12|10|||||e|5
Garcinia xanthochymus|Mysore Gamboge. Gamboge|c|12|12|||||e|2
Garrya elliptica|Coast Silk Tassel|s|4|4|11|2|||e|
Garrya fremontii|Fever Bush|s|3|3|4|5|||e|
Gastrodia cunninghamii||h|1||7|8||||2
Gastrodia elata|Tien Ma|h|1|0.3|7|8||||2
Gastrodia sesamoides|Potato Orchid|h|0.6|||||||2
Gaultheria adenothrix||s|0.3||5|6|||e|3
Gaultheria antipoda|Snowberry|s|1.2||6|7|||e|2
Gaultheria appressa|White Waxberry|s|2||||||e|2
Gaultheria cumingiana||s|3||||||e|2
Gaultheria depressa|Mountain Snowberry|s|0.1|0.5|5|6|||e|2
Gaultheria fragrantissima|Fragrant Wintergreen|s|1||4|5|||e|2
Gaultheria griffithianum||s|1.8||5|6|9|10|d|2
Gaultheria hispida|Snowberry|s|0.9||5|6|||e|2
Gaultheria hispidula|Creeping Snowberry|s|0.1|1|5|6|8|9|e|4
Gaultheria humifusa|Alpine Wintergreen|h|0.1|0.3|7|8|||e|4
Gaultheria insana||s|0.5||4|6|||e|1
Gaultheria japonica|Creeping Snowberry|s|0.1|1|5|6|8|9|e|4
Gaultheria macrostigma||s|0.5|1|4|5|||e|2
Gaultheria mucronata|Prickly heath|s|1.5|1.2|5|6|10|12|e|4
Gaultheria myrsinoides||s|0.2|0.3|5|7|||e|2
Gaultheria nummularioides||s|0.1|0.5|7|8|12|3|e|2
Gaultheria ovatifolia|Mountain Checkerberry|s|0.2||6|8|||e|3
Gaultheria procumbens|Checkerberry|s|0.2|1|7|8|10|12|e|4
Gaultheria pumila||s|0.1|0.6|4|5|||e|2
Gaultheria pumila leucocarpa||s|0.2|0.3|4|5|||e|2
Gaultheria pyroliifolia||s|0.2||5|7|8|10|e|2
Gaultheria pyroloides||s|0.3|0.3|5|6|||e|3
Gaultheria rigida||s|||||||e|1
Gaultheria sclelophylla||s|||||||e|2
Gaultheria shallon|Shallon|s|1.2|1|5|6|9|10|e|5
Gaultheria trichophylla||s|0.1|0.5|5|6|7|9|e|2
Gaultheria x wisleyensis||s|1|1|5|6|||e|2
Gaylussacia baccata|Black Huckleberry|s|1|1|5|6|||d|4
Gaylussacia brachycera|Box Huckleberry|s|0.5|1|5|6|||e|2
Gaylussacia dumosa|Dwarf Huckleberry|s|0.3||6|6|||d|3
Gaylussacia frondosa|Dangleberry|s|1.8||6|7|||d|3
Gaylussacia ursina|Bear Huckleberry|s|1.8||5|6|||d|2
Geijera parviflora|Australian Willow|c|12|||||||
Geitonoplesium cymosum|Scrambling Lily|l|4||||||e|2
Gelsemium sempervirens|False Jasmine|l|3||5|7|||e|
Genista germanica||s|0.6||6|7|||d|
Genista hispanica|Spanish Gorse|s|0.8|1.5|4|5|||d|
Genista pilosa|Hairy greenweed|s|0.3|0.6|||||e|
Genista pilosa procumbens|Creeping broom|s|0.1|0.3|||||e|
Genista sagittalis|Winged Broom|s|0.3|0.9|||||d|
Genista tinctoria|Dyer's Greenweed|s|0.6|1|6|9|||d|1
Genista tridentata|Carqueja|s|1|||||||3
Gentiana acaulis|Gentian|h|0.1|1|6|7||||
Gentiana andrewsii|Closed Bottle Gentian|h|0.6|0.3|7|8||||
Gentiana crassicaulis||h|0.4||8|8||||
Gentiana cruciata||h|0.4||7|10||||1
Gentiana dahurica||h|0.3||8|8||||
Gentiana decumbens||h|0.3||7|8||||
Gentiana kurroo||h|0.2||8|9||||
Gentiana lutea|Yellow Gentian|h|1.2|0.6|7|8||||1
Gentiana macrophylla|Qin Jiao|h|0.6|0.6|8|9||||1
Gentiana manshurica||h|0.3||8|9||||
Gentiana pannonica||h|0.6||7|8||||1
Gentiana pneumonanthe|Marsh Gentian|h|0.3|||||||
Gentiana puberulenta|Downy gentian|h|0.4||8|9||||
Gentiana punctata|Spotted Gentian|h|0.6||6|7||||1
Gentiana purpurea||h|0.6||7|8||||1
Gentiana saponaria|Harvestbells|h|0.8||8|10||||
Gentiana scabra|Long Dan Cao|h|0.3|0.2|8|9||||1
Gentiana scabra buergeri||h|0.5||8|9||||1
Gentiana straminea||h|0.3||8|9||||
Gentiana thunbergii||h|0.2||7|9||||1
Gentiana triflora||h|0.5|0.3|8|9||||
Gentiana tubiflora||h|0.1|0.1|7|8||||
Gentianella amarella|Felwort|h|0.3||8|9||||
Gentianella diemensis||h|0.3||8|9||||
Gentianella quinquefolia|Ague Weed|h|0.6||7|8||||
Geocaulon lividum|False Toadflax|h||||||||1
Geodorum densiflorum|Nodding Swamp Orchid|h|0.3|0.3||||||
Geranium bicknellii|Bicknell's cranesbill|h|0.6|||||||1
Geranium dissectum|Cut-Leafed Cranesbill|h|0.6||5|8||||1
Geranium erianthum|Wooly Geranium|h|0.3||6|8||||1
Geranium incanum|Geranium|h|0.4|0.6|8|10||||1
Geranium lucidum|Shining geranium|h|0.5||5|8||||
Geranium macrorrhizum|Bigroot Geranium|h|0.5|0.6|6|8||||
Geranium maculatum|Spotted Cranesbill|h|0.6|0.5|4|7||||
Geranium molle|Dovefoot Geranium|h|0.4||4|9||||
Geranium nepalense|Nepalese Crane's Bill|h|1||7|8||||1
Geranium ocellatum||h|0.3||7|8||||
Geranium pilosum||h|0.3|||||||1
Geranium potentilloides|Native Carrot|h|0.6|||||||1
Geranium pratense|Meadow Crane's Bill|h|1.2||6|9||||
Geranium pusillum|Small geranium|h|1||6|9||||
Geranium richardsonii|Richardson’s Geranium|h|0.9|||||||2
Geranium robertianum|Herb Robert|h|0.4|0.4|6|10||||
Geranium rotundifolium|Roundleaf geranium|h|0.4||6|7||||
Geranium sibiricum|Siberian geranium|h|0.2|0.5|7|8||||
Geranium solanderi|Solander's Geranium|h|0.6|||||||1
Geranium sylvaticum|Wood Cranesbill|h|1|0.6|6|7||||
Geranium thunbergii|Thunberg's geranium|h|0.3|||||||1
Geranium tuberosum||h|0.3||5|5||||2
Geranium viscosissimum|Sticky Geranium|h|0.9||7|8||||2
Geranium wallichianum||h|0.3|1.5|7|9||||
Geranium wilfordii||h|0.6|||||||
Gerbera lanuginosa||h|0.3|||||||
Geum aleppicum|Yellow Avens|h|0.6||6|9||||1
Geum canadense|White Avens|h|0.8||7|8||||2
Geum japonicum||h|0.6||6|7||||1
Geum pentapetalum|Aleutian avens|s|0.2||7|8|||e|
Geum rivale|Water Avens|h|0.3|0.3|5|9||||3
Geum triflorum|Purple Avens|h|0.3|0.3|7|8||||2
Geum triflorum var. ciliatum|Prairie-smoke|h|0.4|||||||1
Geum urbanum|Wood Avens|h|0.5|0.5|6|8||||3
Gevuina avellana|Chilean Hazel|s|10|10|6|8|10|10|e|3
Gigantochloa albociliata|Clumping bamboo|s|12|4|||||e|3
Gigantochloa apus|Watho. Tabashir Bamboo|s|20|6|||||e|2
Gigantochloa atroviolacea|Black Bamboo. Giant Black bamboo|s|12|4|||||e|2
Gigantochloa balui|Clumping Bamboo|s|10|4|||||e|2
Gigantochloa hasskarliana|Awi Tela|s|10|5|||||e|4
Gigantochloa levis|Bulo semilang|s|15|4|||||e|3
Gigantochloa verticillata|Whorled bamboo|s|15|6|||||e|3
Gillenia stipulata|American Ipecacuanna|h|1.2||5|6||||
Gillenia trifoliata|Indian Physic|h|1.2|0.6|6|6||||
Gingidia harveyana||h|0.5|||||||1
Ginkgo biloba|Maidenhair Tree|c|30|9|4|5|10|11|d|5
Girardinia diversifolia|Himalayan Nettle|h|3||9|10||||2
Gladiolus cruentus||t|0.9||7|8||||1
Gladiolus dalenii|Cornflag|t|1.5||7|8||||1
Gladiolus permeabilis edulis||t|0.4||8|9||||2
Gladiolus quartinianus||t|1.2||8|8||||2
Gladiolus spicatus||t||||||||1
Gladiolus unguiculatus||t||||||||1
Gladiolus zambesiacus||t||||||||1
Glandularia canadensis|Rose Verbena|h|0.3|0.4||||||
Glaucium flavum|Horned Poppy|h|0.6|0.5|6|8||||2
Glaux maritima|Black Saltwort|h|0.3|0.3|6|8||||2
Glechoma hederacea|Ground Ivy|h|0.2|1|3|5|||e|2
Gleditsia aquatica|Water Locust|c|12||7|8|||d|
Gleditsia caspica|Caspian Locust|c|12||4|5|10|10|d|1
Gleditsia japonica||c|20|12|||||d|3
Gleditsia koraiensis|Korean Honey Locust|c|20||6|6|10|12|d|2
Gleditsia macracantha||c|18||4|5|||d|
Gleditsia sinensis|Locust|c|12||||||d|3
Gleditsia triacanthos|Honey Locust|c|20|15|7|7|10|11|d|3
Glehnia littoralis|Bei Sha Shen|h|0.3||6|7||||2
Gliricidia sepium|Gliricidia|s|10|8|||||d|2
Globularia vulgaris||h|0.2||7|8|||e|
Glochidion eriocarpum||s|4||||||d|
Glochidion puberum|Needlebush|s|3||||||d|
Gloriosa superba|Gloriosa Lily|l|2.5|0.3|||||d|
Gluta laccifera|Lacquer tree|c|18|12|||||d|
Gluta usitata|Burmese Varnish Tree|c|25|20|||||d|
Glyceria acutiflora|Creeping mannagrass|h|0.6|||||||1
Glyceria borealis|Northern mannagrass|h|1.5|||||||3
Glyceria fluitans|Floating Manna Grass|h|0.5|0.5|5|8||||3
Glyceria occidentalis|Northwestern mannagrass|h|1|||||||1
Glyceria plicata||h|0.8||5|6||||1
Glyceria septentrionalis|Eastern Manna Grass|h|1.5|||||||1
Glyceria striata|Fowl Manna Grass|h|1.2|||||||2
Glycine max|Soya Bean|h|0.6||7|9||||4
Glycine soja|Wild Soya Bean|h|0.6||7|9||||3
Glycine spp.|Perennial Soybean|h|0.6|0.3||||||4
Glycine tabacina|Glycine Pea|l||||||||2
Glycyrrhiza aspera||h|0.3||6|7||||1
Glycyrrhiza echinata|Wild Liquorice|h|1||6|7||||4
Glycyrrhiza glabra|Liquorice|h|1.2|1|6|7||||4
Glycyrrhiza lepidota|Wild Liquorice|h|1.1||7|8||||2
Glycyrrhiza malensis||h||||||||2
Glycyrrhiza uralensis|Gan Cao|h|0.6|0.4|6|8||||3
Glyptostrobus pensilis|Chinese Swamp Cypress|c|10||1|3|||d|
Gmelina arborea|Gmelina|c|25|22|||||d|2
Gnaphalium affine||h|0.3|||||||1
Gnaphalium hypoleucum||h|0.6|||||||1
Gnaphalium indicum||h|0.2|||||||1
Gnaphalium japonicum||h|0.4|||||||1
Gnaphalium keriense||h|0.2|||||||
Gnaphalium luteoalbum|Jersey Cudweed|h|0.2||6|8||||1
Gnaphalium uliginosum|Marsh Cudweed|h|0.2|0.2|7|8||||
Gnetum africanum|Eru|l|12|0.4|||||e|4
Gnetum buchholzianum|Jointfir|l|10|0.4|||||e|4
Gnetum gnemon|Jointfir|c|15|5|||||e|3
Goniorrhachis marginata|Goniorrhachis|c|25|20|||||e|
Gonostegia hirta||h|1||6|7||||
Goodenia ovata||s|1.8|2.5|4|8||||
Goodenia varia||s|0.6|||||||
Goodyera oblongifolia|Western Rattlesnake Plantain|h|0.3||8|8||||1
Goodyera pubescens|Downy Rattlesnake Plantain|h|0.4||7|8|||e|
Goodyera repens|Creeping Lady's Tresses|h|0.3||7|8||||
Gossypium arboreum|Tree Cotton|s|5|3||||||2
Gossypium barbadense|Sea Island Cotton|s|3|2.5|||||e|3
Gossypium herbaceum|Levant cotton|s|1.2|1.2||||||3
Gossypium hirsutum|Upland Cotton|s|2|2||||||2
Gouania lupuloides|Chew Stick|l|10|0.3||||||2
Gratiola officinalis|Hedge Hyssop|h|0.4|0.3|6|8||||
Gratiola pedunculata||h|0.3|||||||
Grazielodendron riodocensis|Grazielodendron|c|23|18|||||d|
Greigia sphacelata||h|0.9|||||||1
Grevillea robusta|Silky Oak|c|30|15|4|5|||e|2
Grewia biloba parviflora||s|3||7|8|||d|1
Grewia oppositifolia||s|||||||d|2
Griffonia simplicifolia|Griffonia|l|3|0.4|||||e|2
Grindelia camporum|Gumplant|h|1.2|0.8|7|8||||
Grindelia hirsutula|Gumweed|h|1|0.3|||||e|
Grindelia humilis|Hairy Gumweed|h|1.5||7|8||||
Grindelia lanceolata|Rosin Weed|h|1.5||7|9||||1
Grindelia robusta|Great Valley Gumweed|h|0.6||5|9||||1
Grindelia squarrosa|Curlycup gumweed|h|0.9||7|9||||1
Griselinia littoralis||s|6|5|5|5|||e|2
Grusonia clavata|Dagger Club Cholla|s|0.4|||||||2
Grusonia grahamii|Graham’s Club Cholla|s|0.3|||||||2
Guadua angustifolia|Clumping Bamboo. Guadua|s|25|5|||||e|
Guaiacum officinale|Lignum Vitae|c|10|10|||||e|2
Guaiacum sanctum|Lignum Vitae|u|6|6|||||e|
Guarea guidonia|Muskwood|c|15|12|||||e|
Guazuma ulmifolia|Bastard Cedar. West Indian elm|c|30|30|||||d|2
Guibourtia coleosperma|Bushman bean|c|20|20|||||e|2
Guibourtia copallifera|Kobo Tree|c|20|15|||||e|
Guibourtia demeusei|African Rosewood|c|25|20|||||e|
Guibourtia pellegriana|Akume|c|25|20|||||e|
Guibourtia tessmannii|Bubinga|c|50|35|||||e|
Guiera senegalensis|Moshi medicine|s|2.5|2.5|||||e|1
Guizotia abyssinica|Niger Seed|h|1.8||8|9|9|10||3
Gundelia tournefortii|Tournefort's gundelia|h|0.6|||||||2
Gunnera magellanica||h|||7|8||||1
Gunnera perpensa||h|0.5||8|8||||1
Gunnera tinctoria|Gunnera|h|2||7|8||||1
Gustavia superba|Membrillo|c|15|12|||||e|3
Gutierrezia sarothrae|Broomweed|s|1||8|10|||d|
Gymnadenia conopsea|Fragrant Orchid|t|0.3||6|8||||2
Gymnanthemum amygdalinum|Bitterleaf|s|8|7|||||e|4
Gymnema sylvestre|Gurmar|l|3|0.3|||||e|3
Gymnocarpium dryopteris|Northern oak fern|g|0.3|0.3|||||d|
Gymnocladus chinensis|Soap Tree|c|12||4|4|10|10|d|2
Gymnocladus dioica|Kentucky Coffee Tree|c|20|15|6|6|10|10|d|3
Gynandriris sisyrinchium|Spanish Nut|h|0.2|0.1|5|6||||1
Gynatrix pulchella|Hemp Bush|s|2.5||7|7|||e|
Gynerium sagittatum|Uva Grass|h|4|0.4|||||e|
Gynostemma pentaphyllum|Sweet Tea Vine|h|8||7|8||||2
Gynura procumbens|Longevity Spinach|l|2|0.3|||||e|4
Gynura segetum||h||||||||
Gypsophila arrostii|Arrost's baby's-breath|h|1|||||||
Gypsophila davurica||h|0.6|||||||1
Gypsophila licentiana||h|0.4||7|8||||1
Gypsophila oldhamiana|Manchurian Baby's Breath|h|1|1.2|8|8||||1
Gypsophila paniculata|Baby's Breath|h|1.2|1|7|8||||
Gypsophila struthium||h|0.2|0.5||||||
Habenaria intermedia||h|0.5|||||||2
Habenaria sparsiflora|Sparse-flowered bog orchid|h|0.6||5|8||||1
Hablitzia tamnoides|Caucasian spinach|l|3|0.5||||||4
Hackelia uncinatum||h|0.7||6|8||||
Hakea drupacea|Sweet Hakea|s|2|2|12|2||||
Hakea sericea|Silky Hakea|s|3||6|7|||e|
Hakea suberea|Cork Tree|u|5|||||||1
Halenia elliptica|Spurred Gentian|h|0.6||7|8||||
Halerpestes sarmentosa||h||||||||
Halesia carolina|Silver-Bell Tree|u|8|10|5|5|10|10|d|1
Halesia tetraptera|Silverbell or Mountain Silverbell|c|10|10|||||d|2
Halimione portulacoides|Sea Purslane|s|0.8||7|9|||e|3
Halimodendron halodendron|Salt Tree|s|2||7|8|||d|
Halogeton arachnoideus||h|0.3||7|8||||1
Haloxylon ammodendron|Saxaul|s|2||6|7|||e|
Haloxylon persicum|Salt Tree|u|4.5||5|6||||
Haloxylon spp|Saxaul|s|8|6|||||e|3
Hamamelis virginiana|Witch Hazel|s|5|5|9|11|8|9|d|1
Hancornia speciosa|Mangaba Rubber Tree|u|7|5|||||d|3
Handroanthus guayacan|Guayacan|c|40|25|||||d|
Handroanthus impetiginosus|Pau D'Arco|c|20|20|||||d|2
Handroanthus serratifolius|Yellow Trumpet Tree|c|30|25|||||d|
Haplopappus nuttallii||h|0.3|||||||1
Haplopappus spinulosus|Spiny Ironplant|s|0.6||8|8|||e|
Hardenbergia violacea|Coral Pea|l|2||3|4|||e|1
Hebe 'Great Orme'|Great Orme Hebe|s|1.5|1.2|8|9|||e|
Hebe brachysiphon||s|2|2|7|8|||e|
Hebe dieffenbachii||s|1.2|1.6|5|5|||e|
Hebe rakaiensis||s|1|1.2|5|5|||e|
Hebe salicifolia||s|4.5|3|6|8|||e|
Hebe speciosa|New Zealand hebe|s|1.5||8|9|||e|
Hebe x franciscana|Hebe|s|2.5|3|8|9|||e|
Hedeoma pulegioides|American Pennyroyal|h|0.3|0.2|7|9||||3
Hedera helix|Ivy|l|15|5|10|11|||e|
Hedera nepalensis|Nepal Ivy|l|15|5|||||e|
Hedychium coronarium|Butterfly Ginger|h|1.5|1|8|10||||2
Hedychium gracile||h|0.6||9|9||||1
Hedychium spicatum||h|1.5|0.7|10|10||||1
Hedysarum alpinum|Alpine chainpod  or Sweetvetch|h|1||6|6||||4
Hedysarum arcticum||h|0.3||6|6||||2
Hedysarum boreale|Northern Chainpod|h|0.6|0.5|7|8||||1
Hedysarum boreale mackenzii|Liquorice Root|h|0.1|0.5|7|8||||4
Hedysarum hedysaroides|Alpine French Honeysuckle|h|0.4|||||||3
Hedysarum occidentale|Western Chainpod|h|0.1|0.5|7|8||||3
Hedysarum sachalinense||h|0.5|||||||2
Hedysarum sulphurescens|White Sweetvetch|h|0.7|||||||2
Hedysarum vicioides||h|0.7|||||||2
Heimia myrtifolia||s|1.5||8|9|||d|1
Heimia salicifolia|Erva De Vida|s|3||8|9|||d|1
Heldreichia rotundifolia||h|0.3|||||||2
Helenium amarum|Bitter Sneezeweed|h|0.6||8|10||||
Helenium autumnale|Sneezeweed|h|1.8|0.5|8|10||||
Helenium hoopesii|Owls Claws|h|0.9|0.5|6|9||||1
Helenium puberulum|Rosilla|h|1.5||8|10||||1
Helianthemum canadense|Frostweed|h|0.4||5|7||||
Helianthemum nummularium|Common Rockrose|s|0.5|1|6|9|||e|
Helianthus annuus|Sunflower|h|3|0.3|7|9|9|10||5
Helianthus cusickii|Cusick's sunflower|h|0.6|0.2||||||3
Helianthus decapetalus|Thinleaf sunflower|h|1.2|1.2||||||
Helianthus doronicoides|Sunflower|h|1.8|0.6|9|10||||2
Helianthus giganteus|Giant Sunflower|h|3.6||9|10|10|11||3
Helianthus hybrids|Perennial Sunflower|h|3.6|0.6||||||4
Helianthus laetiflorus|Showy Sunflower|h|2||8|10||||2
Helianthus lenticularis|Wild Sunflower|h|3|||||||5
Helianthus maximilianii|Maximillian Sunflower|h|2.4||9|10||||3
Helianthus nuttallii|Nuttall’s Sunflower|h|3|||||||3
Helianthus pauciflorus|Stiff Sunflower|h|1.5|0.3||||||4
Helianthus petiolaris|Prairie Sunflower|h|1.5||7|9||||3
Helianthus strumosus|Paleleaf Woodland Sunflower|h|2||9|10||||2
Helianthus tuberosus|Jerusalem Artichoke|h|2.4|0.6|10|10||||4
Helichrysum apiculatum|Common Everlasting Flower|s|0.6|||||||
Helichrysum arenarium|Everlasting Flower|h|0.3||8|8||||
Helichrysum italicum|Curry Plant|s|0.6|1|7|8|||e|2
Helichrysum orientale||h|0.3||7|8||||
Helichrysum stoechas||h|0.5|1|7|8||||
Helicostylis tomentosa|Letterhout|c|20|20|||||e|4
Heliomeris multiflora var. multiflora|Showy Goldeneye|h|1|||||||3
Heliopsis helianthoides|False sunflower|h|1.5|1.2||||||2
Heliotropium arborescens|Heliotrope|s|1|1|5|9|||e|
Heliotropium ellipticum||h|0.3|||||||
Helleborus foetidus|Stinking Hellebore|h|0.8|0.3|2|4|||e|
Helleborus niger|Black Hellebore|h|0.3|0.3|1|2|||e|
Helleborus viridis|Green Hellebore|h|0.3|0.3|2|4||||
Helosciadium nodiflorum|Fool's-water-cress|h|1|||||||3
Helwingia chinensis||s|1.5||4|5|||e|1
Helwingia himalaica||s|2.5||4|5|||d|1
Helwingia japonica||s|1.5|1.5|4|5|||d|1
Helwingia liukiuensis||s|1.5|1.5|||||d|1
Hemerocallis altissima||h|1.2||7|9||||4
Hemerocallis aurantiaca||h|0.8|0.5|6|9|||e|4
Hemerocallis bulbiferum||h||||||||4
Hemerocallis citrina|Citron daylily|h|0.8|0.8|6|7||||4
Hemerocallis coreana||h|0.4|||||||4
Hemerocallis darrowiana|Day Lily|h|0.1|||||||4
Hemerocallis dumortieri|Dumortier's daylily|h|0.5|0.6|5|6||||4
Hemerocallis exaltata||h|1|0.5|6|7||||4
Hemerocallis forrestii||h|0.4||||||e|2
Hemerocallis fulva|Common Day Lily|h|1|1|6|8||||5
Hemerocallis fulva longituba||h|1||6|8||||4
Hemerocallis graminea||h|0.8|||||||4
Hemerocallis hakunensis||h|0.8|||||||4
Hemerocallis lilioasphodelus|Yellow Day Lily|h|0.6|1|5|7||||4
Hemerocallis littorea|Coastal Day Lily|h|0.9|0.6|8|9||||4
Hemerocallis micrantha||h|0.8|||||||4
Hemerocallis middendorffii|Amur daylily|h|0.9|0.5|6|7||||5
Hemerocallis middendorffii esculenta||h|0.5||6|7||||5
Hemerocallis minor|Grassleaf Day Lily|h|0.5|0.5|5|6||||4
Hemerocallis multiflora||h|1|0.5|7|9||||4
Hemerocallis pedicellata||h|0.9|||||||4
Hemerocallis plicata||h|0.5|||||||4
Hemerocallis species||h|1.2||7|9||||4
Hemerocallis thunbergii||h|0.5|0.5|7|8||||4
Hemerocallis yezoensis||h|0.8||5|6||||4
Hemiphragma heterophyllum||h|0.1|1|7|8|8|9||2
Hemiptelea davidii||c|15||4|4|||d|2
Hemizonia fascicuata||h|0.9|||||||1
Hemizonia luzulifolia||h|0.5|||||||2
Hepatica acutiloba|American Liverleaf|h|0.3|0.2|4|5||||
Hepatica americana|American Liverleaf|h|0.3|0.2|4|5||||
Hepatica nobilis|Hepatica|h|0.1|0.1|2|3||||
Heracleum lallii||h||||||||
Heracleum moellendorfii||h|1||7|8||||1
Heracleum pubescens|Downy Cow-Parsnip|h|0.8|||||||2
Heracleum sphondylium|Cow Parsnip|h|1.8||6|9||||3
Heracleum sphondylium montanum|Cow Parsnip|h|3||7|7||||3
Heracleum sphondylium sibiricum||h|1.8||6|9||||3
Heracleum tuberosum||h||||||||2
Heracleum wallichii||h|0.6|||||||
Herniaria glabra|Rupture Wort|h|||7|7||||
Herniaria hirsuta|Hairy Rupture Wort|h|||7|8||||
Herpetospermum pedunculosum||l|2||7|10|8|10||1
Hesperaloe funifera|New Mexico false yucca|h|1.8||9|10|||e|
Hesperaloe nocturna||h|1.8||9|10|||e|
Hesperantha baurii||t|0.2||7|8||||1
Hesperis matronalis|Sweet Rocket|h|0.8|0.6|5|7|6|8||2
Hesperocallis undulata|Desert Lily|t|0.9|0.2|2|3||||4
Heteropappus hispidus||h|0.3|||||||1
Heuchera americana|Rock Geranium|h|0.5|0.3|7|8|||e|
Heuchera cylindrica|Alum Root|h|0.5|0.5|7|8|||e|1
Heuchera diversifolia|Alum Root|h|0.6|0.4|7|8|||e|1
Heuchera glabra|Alpine Heuchera|h|0.6||7|8|||e|1
Heuchera micrantha|Alum Root|h|0.7|0.4|7|8|||e|1
Heuchera sanguinea|Coral Bells|h|0.4|0.5|7|8|||e|1
Heuchera versicolor|Pink alumroot|h|0.2||7|8|||e|
Hevea benthamiana|Hevea|c|20|15|||||e|3
Hevea brasiliensis|Para Rubber Tree|c|20|16|||||d|2
Hibiscus acetosella|Cranberry Hibiscus|h|1.5||||||e|3
Hibiscus cannabinus|Kenaf|h|1.8||8|9|10|11||4
Hibiscus diversifolius|Swamp Hibiscus|s|1|0.6|||||d|2
Hibiscus heterophyllus|Native Rosella|s|1.8||||||e|2
Hibiscus moscheutos|Swamp Rose Mallow|h|2.5|2|7|9||||1
Hibiscus mutabilis|Cotton Rose|s|3|3|8|10|||d|2
Hibiscus radiatus|Monarch Rosemallow. Ruby hibiscus|s|2|1|||||e|2
Hibiscus rosa-sinensis|Chinese Hibiscus|s|2.5|2.5|||||e|3
Hibiscus sabdariffa|Roselle|h|3|2|8|10|10|11||3
Hibiscus sinosyriacus|Rose Of Sharon|s|3|2|9|9|||d|4
Hibiscus syriacus|Rose Of Sharon|s|3|2|9|9|||d|4
Hibiscus tilliaceus|Beach Hibiscus|u|8|6|||||e|2
Hibiscus trionum|Flower Of An Hour|h|0.6|0.3|7|8||||2
Hieracium albertinum||h||||||||
Hieracium umbellatum|Hawkweed|h|0.8||7|9||||1
Hieracium venosum|Rattlesnake Weed|h|0.3|||||||
Hierochloe odorata|Holy Grass|h|0.6|0.6|4|5||||2
Hilaria jamesii|Galleta|h|0.3||7|8||||
Himalayacalamus asper||s|6||||||e|
Himalayacalamus brevinodus||s|9||||||e|2
Himalayacalamus cupreus||s|6||||||e|3
Himalayacalamus falconeri||s|6|1|||||e|3
Himalayacalamus fimbriatus||s|6||||||e|1
Himalayacalamus hookerianus|Padang|s|9||||||e|2
Himatanthus sucuuba|Plumeria sucuuba|c|12|10|||||e|
Hippophae goniocarpa|Cornered-fruit Sea Buckthorn|c|15||4|4|9|10|d|3
Hippophae gyantsensis||c|15||4|4|9|10|d|3
Hippophae neurocarpa||c|15||4|4|9|10|d|3
Hippophae rhamnoides|Sea Buckthorn|s|6|2.5|4|4|9|10|d|5
Hippophae rhamnoides turkestanica|Sea Buckthorn|s|6|2.5|4|4|9|10|d|5
Hippophae salicifolia|Willow-Leaved Sea Buckthorn|c|15||4|4|9|10|d|5
Hippophae sinensis|Chinese Sea Buckthorn|c|15||4|4|9|10|d|5
Hippophae tibetana|Tibetan Sea Buckthorn|c|15||4|4|9|10|d|4
Hippuris vulgaris|Common Mare’s Tail|h|0.5||6|7||||4
Hirschfeldia incana|Greek Mustard|h|1||6|9||||2
Hoffmannseggia densiflora|Indian Rush-Pea|h|0.3|||||||2
Hoheria populnea|Lacebark|u|5|5|8|9|||e|
Hoheria sexstylosa|Ribbonwood|u|8|6|7|8|||e|1
Holboellia angustifolia||l|||||||e|2
Holboellia coriacea|Sausage Vine|l|7||4|5|7|9|e|2
Holboellia grandiflora||l|||5|5|8|9|e|2
Holboellia latifolia||l|4||3|3|||e|3
Holodiscus australis|Mountain Spray|s|2.5|||||||1
Holodiscus discolor|Creambush|s|3|3|7|7|10|10|d|1
Holodiscus discolor var. discolor|Ocean Spray|s|3|||||||2
Holodiscus dumosus|Rock Spiraea|s|4.5||7|7|10|10|d|1
Hololeion krameri||h|0.9||9|10||||1
Hololeion maximowiczii||h|0.9||9|10||||2
Homalanthus populifolius|Bleeding Heart|s|5|6|||||e|
Homalocephala polycephala|Triangle Cactus|s|0.6|||||||3
Homalocephala texensis|Horse Crippler or Devil's Head cactus.|s|0.1|||||||3
Homoranthus flavescens||s|0.5|||||||
Honckenya peploides|Sea Sandwort|h|0.2|1|5|8|7|9||3
Hordeum brachyantherum|Meadow barley|h|1|||||||2
Hordeum bulbosum|Bulbous Barley|h|1.2||6|7||||2
Hordeum deficiens||h||||||||3
Hordeum distichon|Two-Rowed Barley|h|1.2||6|8||||4
Hordeum hexastichon|Six-Row Barley|h|1.2|||||||3
Hordeum intermedium||h|1|||||||2
Hordeum jubatum|Foxtail Barley|h|0.6||6|6||||1
Hordeum murinum|Mouse Barley|h|0.6|||||||1
Hordeum trifurcatum|Egyptian Barley|h|1|||||||2
Hordeum vulgare|Cultivated Barley|h|1|0.2|6|8||||5
Hordeum zeocriton|Sprat Barley|h|1|||||||2
Hosta clausa||h|0.2|1|7|8||||1
Hosta clavata||h|0.5|||||||1
Hosta crispula||h|0.6|1|6|7||||2
Hosta longipes||h|0.3|1|7|9||||3
Hosta longissima|Swamp Hosta|h|0.2|0.5|7|8||||2
Hosta montana||h|1|1|9|10||||2
Hosta nigrescens|Kuro-Giboshi|h|1|0.7|8|9||||1
Hosta plantaginae|August Lily|h|0.6|1.2|7|9||||1
Hosta rectifolia||h|0.6|0.8|8|9||||1
Hosta sieboldiana||h|1|1.5|5|9||||2
Hosta sieboldii||h|0.5|0.8|8|9||||1
Hosta species||h|||8|9||||1
Hosta tardiva|Nankai-Giboshi|h|0.5||8|9||||2
Hosta undulata||h|0.3|1|7|8||||2
Hosta ventricosa|Blue plantain lily|h|0.6|1|5|7||||2
Hottonia palustris|Water Violet|h|0.9||5|6||||
Houstonia caerulea|Azure bluet or Quaker ladies|g|0.1|0.1||||||2
Houttuynia cordata|Tsi|h|0.6|1|6|6||||4
Hovenia dulcis|Japanese Raisin Tree|c|10|7|7|7|9|10|d|3
Humulus americanus|American Hop|l|7|||||||3
Humulus japonicus|Japanese Hop|l|6||7|8||||2
Humulus lupulus|Hop|l|7||7|8||||4
Humulus neomexicanus|New Mexico or Western Hop|l|6|||||||3
Hyacinthoides nonscripta|Bluebell|t|0.3|0.2|5|6||||
Hyacinthus orientalis|Hyacinth|t|0.3|0.1|4|5||||
Hydnocarpus kurzii|Chaulmugra|c|15|15|||||e|
Hydrangea anomala|Hydrangea|l|12||6|7|||d|3
Hydrangea arborescens|Seven Barks|s|3|2|7|8|||d|1
Hydrangea aspera|Hydrangea|s|4|4|7|9|||d|1
Hydrangea hirta||s|1||7|7|||d|1
Hydrangea macrophylla|French hydrangea|s|3|3|7|9|||d|3
Hydrangea paniculata|Panicled hydrangea|s|4|4|7|8|||d|1
Hydrangea serrata|Hydrangea|s|2|1|7|8|||d|2
Hydrangea serrata amagiana||s|2||7|8|||d|4
Hydrangea serrata thunbergii|Tea of heaven|s|1.5||7|8|||d|3
Hydrastis canadensis|Goldenseal|h|0.3|0.3|5|6||||
Hydrilla verticillata|Hydrilla|h|||5|10||||
Hydrocotyle sibthorpioides|Water Pennywort|h|0.1|0.3|5|9||||1
Hydrocotyle vulgaris|Pennywort|h|0.1|0.5|6|8||||1
Hydrophyllum canadense|John's Cabbage|h|0.3|||||||3
Hydrophyllum capitatum|Ballhead waterleaf|h|0.4|||||||2
Hydrophyllum fendleri|Fendler’s or Rocky Mountain waterleaf|h|0.6|||||||2
Hydrophyllum occidentale|Western Waterleaf|h|0.5|||||||3
Hydrophyllum tenuipes|Pacific Waterleaf|h|0.8|||||||2
Hydrophyllum virginianum|Virginia Waterleaf|h|0.6|0.3|5|5||||3
Hylocereus megalanthus|Yellow Pitaya|s|2|0.5|||||e|4
Hylocereus undatus|Dragon Fruit|s|4|2|||||e|4
Hymenaea courbaril|West Indian Locust|c|30|28|||||e|3
Hymenaea martiana|Copal|c|13|10|||||e|2
Hymenaea verrucosa|East African Copal. Zanzibar copal tree|c|15|15|||||e|
Hymenanthera dentata|Tree Violet|s|6||4|4|||e|
Hymenopappus filifolius|Fineleaf Woollywhite|h|0.9|||||||
Hymenopappus lugens|Fineleaf hymenopappus|h|1|||||||1
Hymenoxys cooperi|Cooper's Rubberweed|h|0.9|||||||
Hymenoxys hoopesii|Orange sneezeweed|h|1|||||||1
Hymenoxys richardsonii|Pingue Hymenoxys|h|0.2|||||||2
Hymenoxys richardsonii var. floribunda|Colorado Rubberweed|h|0.5|||||||
Hyoscyamus albus|White Henbane|h|0.9|||||||
Hyoscyamus aureus||h|0.6|||||||
Hyoscyamus niger|Henbane|h|1|1|6|8||||
Hypericum androsaemum|Tutsan|s|1|1|6|8|||d|
Hypericum ascyron|Great Saint John's Wort|h|1.5||7|8||||1
Hypericum attenuatum||h|0.6||7|9||||1
Hypericum bellum||s|1|1.5|7|8|||e|
Hypericum calycinum|Rose Of Sharon|s|0.3|1|6|9|||e|
Hypericum erectum||h|0.6||7|8||||1
Hypericum forrestii||s|2||7|9|||d|
Hypericum hypericoides|St. Andrews Cross|s|1.2||7|9|||d|
Hypericum japonicum|Matted St. John's Wort|h|0.5||7|8||||
Hypericum kamtschaticum||h|0.3|||||||1
Hypericum monogynum||s|0.7||7|9|||e|
Hypericum patulum|Goldencup St. Johnswort|s|1|1|8|10|||e|
Hypericum perforatum|St. John's Wort|h|0.9|0.6|5|8||||2
Hypericum sampsonii||h|0.6||7|8||||1
Hyphaene thebaica|Doum Palm. Gingerbread palm.|s|10|8|||||e|2
Hypochoeris apargioides||h||||||||1
Hypochoeris glabra|Smooth Cat's Ear|h|0.3||6|10||||1
Hypochoeris incana||h||||||||2
Hypochoeris maculata|Spotted Hawkweed|h|0.6||6|8||||2
Hypochoeris radicata|Cat's Ear|h|0.3||6|9||||2
Hypochoeris scorzonerae||h||||||||1
Hypoxis hygrometrica|Golden Weather Glass|h|0.2|0.1|5|7||||2
Hypoxis pratensis|Golden Weather Glass|t|0.4|||||||
Hyssopus officinalis|Hyssop|s|0.6|0.6|7|9|||e|2
Iberis amara|Rocket Candytuft|h|0.3|0.2|6|7||||1
Iberis umbellata|Candytuft|h|0.3|0.2|5|9||||
Idesia polycarpa|Idesia|c|12|10|6|7|||d|1
Ilex aculeolata||s|3||4|5|||e|1
Ilex aquifolium|Holly|s|9|5|5|6|||e|2
Ilex asprella||s|3||4|4|||d|
Ilex cassine|Cassine|c|10||5|6|||e|1
Ilex chapaensis||s|10||4|4|10|11|d|1
Ilex coriacea|Large Gallberry|s|3||4|5|10|10|e|1
Ilex cornuta|Horned Holly|s|4|5|4|4|10|12|e|1
Ilex crenata|Japanese Holly|s|5|3|5|6|9|10|e|1
Ilex glabra|Inkberry|s|3|2|||||e|1
Ilex integra|Mochi Tree|u|6|5|4|4|||e|1
Ilex latifolia|Tarajo|c|10|5|5|6|||e|1
Ilex macropoda||c|13||6|6|||d|1
Ilex opaca|American Holly|s|15|1.5|5|6|||e|2
Ilex paraguariensis|Yerba mate|u|8|||||||4
Ilex pedunculosa||s|10|6|6|6|||e|1
Ilex pubescens||s|3.5||4|5|||e|
Ilex purpurea||c|12||5|6|||e|
Ilex rotunda|Kurogane holly|c|20||4|4|||e|
Ilex verticillata|Winterberry|s|2|1.5|5|6|||d|1
Ilex vomitoria|Yaupon Holly|s|6||4|5|||e|1
Ilex x altaclerensis|Holly|s|4|3|||||e|
Ilex yunnanensis||s|4||5|6|||e|
Illicium anisatum|Star Anise|s|6|6|3|5|||e|1
Illicium floridanum|Aniseed Tree|s|2|2|5|6|||e|1
Illicium verum|Ba Jiao Hui Xian|u|5|3|3|5|10|10|e|3
Impatiens aurella|Paleyellow touch-me-not|h||||||||2
Impatiens balsamina|Rose Balsam|h|0.6|0.5||||||2
Impatiens capensis|Jewelweed|h|1.2||7|10||||3
Impatiens ecalcarata||h||||||||2
Impatiens edgeworthii||h|0.6|||||||
Impatiens glandulifera|Jewelweed|h|1.5||8|10|9|11||3
Impatiens noli-tangere|Touch-Me-Not|h|1||7|9|8|10||3
Impatiens occidentalis||h||||||||3
Impatiens pallida|Pale Jewelweed|h|1.5|0.6||||||3
Impatiens parviflora|Smallflower touchmenot|h|1|||||||2
Impatiens sulcata||h|1.5||8|9|9|10||2
Impatiens textori||h|0.6||8|9||||1
Impatiens tingens||h|0.6|||||||1
Imperata cylindrica|Cogongrass|h|1.2|0.6|8|9||||3
Incarvillea delavayi|Hardy Gloxinia|h|0.4|0.3|5|6||||1
Incarvillea sinensis||h|0.9|||||||1
Indigofera arrecta|Bengal Indigo|h|2|2||||||2
Indigofera cassioides||s|3.5||||||d|1
Indigofera decora|Chinese indigo|s|1|1|6|8|||d|2
Indigofera hebepetala||s|1.2||8|9|||d|1
Indigofera hendecaphylla|Creeping indigo|s|0.5|0.5||||||
Indigofera heterantha|Indigo Bush|s|3|2.5|8|9|||d|1
Indigofera kirilowii|Kirilow's indigo|s|1.5||6|7|||d|
Indigofera pseudotinctoria|Indigo|s|1|2|7|9|||d|1
Indigofera suffruticosa|Anil Indigo|h|1.5|1.5|||||e|
Indigofera tinctoria|Indigo|s|2|2|||||d|2
Indocalamus latifolius||s|1||||||e|
Inga cinnamomea|Inga Assu|c|12|12|||||e|4
Inga densiflora|Densely flowered Inga|c|15|15||||||4
Inga edulis|Ice Cream Bean|c|18|18|||||e|4
Inga insignis|Guaba de zorro|u|8|10||||||4
Inga jinicuil|Ice Cream Bean|c|20|25|||||e|4
Inga vera|Ice cream bean|c|15|15|||||e|2
Inocarpus fagifer|Tahiti Chestnut|c|20|20|||||e|4
Intsia bijuga|Moluccan Ironwood|c|25|25|||||e|1
Intsia palembanica|Borneo Teak|c|80|60|||||e|1
Inula britannica|Xuan Fu Hua|h|0.8|0.5|8|10||||
Inula britannica chinensis|Xuan Fu Hua|h|0.6|||||||1
Inula cappa|Sheep's Ear|s|1.8|||||||
Inula conyza|Ploughman's Spikenard|h|1.2|0.4|7|8||||
Inula crithmoides|Golden Samphire|h|1||7|8||||2
Inula helenium|Elecampane|h|1.5|1|7|8||||3
Inula racemosa||h|2|1.5|7|8||||
Inula royleana||h|0.6|0.5|8|10||||
Ipomoea alba|Moonflower|l|10||7|8|||e|2
Ipomoea aquatica|Kangkong|h|0.5|0.3|||||e|4
Ipomoea batatas|Sweet Potato|l|3|||||||5
Ipomoea jalapa|Jalap|l|3||||||e|
Ipomoea leptophylla|Bush Moon Flower|h|1.2|||||||3
Ipomoea nil|Japanese Morning Glory|h|5||7|9||||
Ipomoea pandurata|Wild Potato Vine|l|3.5||6|8||||3
Ipomoea plummerae|Huachuca Morning Glory|l|0.4|||||||4
Ipomoea purpurea|Common Morning Glory|l|2.5||7|9||||
Ipomoea sagittata|Saltmarsh Morning Glory|h||||||||
Ipomoea tricolor|Morning Glory|l|5||7|10||||
Ipomopsis aggregata|Skyrocket|h|1|0.3|6|7||||1
Ipomopsis congesta|Ballhead ipomopsis|h|0.3|||||||
Iris cristata|Crested Iris|h|0.2|0.5|5|6||||1
Iris decora||h|0.3||7|7||||
Iris douglasiana|Mountain Iris|h|0.3|0.6|5|6|||e|
Iris ensata|Japanese Water Iris|h|0.6|1|5|7||||1
Iris filifolia||t|0.5||6|6||||1
Iris foetidissima|Stinking Gladwin|h|1|1.5|5|7|||e|
Iris germanica|Purple Flag|h|1|1.5|5|6||||1
Iris germanica florentina|Orris|h|0.9|0.6|5|5||||1
Iris japonica||h|0.6|1|4|4|||e|1
Iris kemaonensis||h|0.5|0.5|5|6||||
Iris macrosiphon|Bowltube Iris|h|0.2||5|6||||
Iris missouriensis|Rocky Mountain Iris|h|0.8|1|5|6||||1
Iris pallida|Dalmation Iris|h|1|1.5|5|6||||2
Iris pseudacorus|Yellow Flag|h|1.5|2|5|7||||1
Iris purdyi|Purdy's Iris|h|0.4||5|7|||e|
Iris sanguinea|Blood iris|h|0.8|1|6|6||||
Iris setosa|Beachhead Iris|h|0.6|1|6|6||||1
Iris sibirica|Siberian Iris|h|0.6|1|6|6||||1
Iris tectorum|Roof Iris|h|0.3|0.5|5|6|||e|1
Iris tenax|Tough-Leaf Iris|h|0.3|0.6|5|5||||
Iris versicolor|Blue Flag|h|0.6|1|5|6||||
Irvingia gabonensis|Dika Nut|c|30|30|||||e|4
Irvingia wombolu|Bitter bush-mango|c|20|20||||||4
Iryanthera laevis|Cumala|c|25|15|||||e|3
Isatis glauca||h|1||6|6||||
Isatis japonica||h||||||||
Isatis lusitanica||h|0.6|||||||1
Isatis tinctoria|Woad|h|1|0.5|6|8||||2
Isodon inflexus||h|0.6|||||||1
Isodon japonicus||h|1|||||||1
Isodon longitubus||h|1|||||||1
Isodon rugosus||s|1.5||7|9|||d|1
Isopogon ceratophyllus|Horny Conebush|s|0.6|1|3|7||||
Itea japonica||s|||||||d|1
Iva axillaris|Deathweed|h|0.2|||||||
Iva xanthifolia|Giant Sumpweed|h|1|||||||2
Ixeris chinensis||h||||||||1
Ixeris dentata||h|0.5|||||||2
Ixeris japonica||h|0.2|0.5||||||1
Ixeris lanceolata||h|0.2|||||||2
Ixeris polycephala||h|0.3|||||||1
Ixeris repens||h||||||||1
Ixeris sonchfolia||h||||||||1
Ixeris stolonifera|Creeping lettuce|h|0.2|0.5||||||1
Jamesia americana|American Cliffbush|s|1.8|||||||1
Jasminum grandiflorum|Jasmin|l|2.5|0.5|||||e|3
Jasminum humile|Yellow Jasmine|s|3|3|7|8|||e|1
Jasminum nudiflorum|Winter-Flowering Jasmin|s|3.6|4.5|12|3|||d|
Jasminum odoratissimum||s|||||||d|1
Jasminum officinale|Jessamine|l|10|10|6|9|||d|2
Jasminum sambac|Jasmine Tea|s|3|3|||||e|3
Jatropha curcas|Physic Nut|u|6|8|||||d|2
Jeffersonia diphylla|Twinleaf|h|0.2|0.2|5|5||||
Jeffersonia dubia|Twinleaf|h|0.3|0.2|5|6||||
Jovibarba sobolifera|Hen And Chickens Houseleek|h|0.1|0.2|7|7|||e|2
Jubaea chilensis|Chilean Wine Palm|c|12|5|||||e|3
Juglans ailanthifolia|Japanese Walnut|c|20|15|6|6|||d|3
Juglans ailanthifolia cordiformis|Heartseed Walnut|c|20|15|6|6|||d|4
Juglans californica|California Walnut|u|6||4|5|||d|2
Juglans cathayensis|Chinese Walnut|c|20|20|5|6|||d|3
Juglans cinerea|Butternut - White Walnut|c|25|20|5|6|10|11|d|3
Juglans hindsii|Hind's Black Walnut|c|15||5|6|||d|3
Juglans intermedia|Hind's Black Walnut|c|30||5|6|||d|3
Juglans major|Arizona Walnut or New Mexico Black Walnut|c|15||5|6|10|12|d|5
Juglans mandschurica|Manchurian Walnut|c|20||5|6|9|10|d|3
Juglans microcarpa|Texas Walnut|u|9|10|5|6|10|12|d|4
Juglans neotropica|Andean Walnut|c|25|18|||||d|3
Juglans nigra|Black Walnut|c|30|20|5|6|10|10|d|3
Juglans olanchana|Olancho walnut|c|45|35|||||d|2
Juglans regia|Walnut|c|20|20|6|6|10|10|d|4
Juglans regia fallax|Walnut|c|30||5|6|||d|3
Juglans regia kamaonia|Walnut|c|30||5|6|||d|3
Juglans sinensis||c|20||5|6|||d|3
Juglans x bisbyi|Buartnut|c|20||5|6|||d|3
Juncus acutus|Sharp Rush|h|1.5||6|6||||
Juncus balticus|Baltic Rush|h|1||6|8||||2
Juncus conglomeratus|Common rush|h|1.5||5|7||||
Juncus dudleyi|Dudley's Rush|h|0.2||6|9||||
Juncus effusus|Soft Rush|h|1.5|0.5|6|8||||1
Juncus inflexus|Hard Rush|h|||6|8||||
Juncus procerus||h||||||||
Juncus tenuis|Poverty Rush|h|0.3||6|9||||
Juniperus ashei|Ashe Juniper|u|6||||10|10|e|1
Juniperus californica|Californian Juniper|u|4.5||2|4|10|10|e|2
Juniperus chinensis|Chinese Juniper|c|15|3|4|4|||e|
Juniperus communis|Juniper|s|9|4|5|6|10|10|e|2
Juniperus communis nana|Juniper|s|0.5|1|5|6|10|10|e|3
Juniperus conferta|Shore Juniper|s|0.2|2|||10|10|e|2
Juniperus deppeana|Alligator Juniper|c|18||2|3|10|11|e|3
Juniperus drupacea|Syrian Juniper|c|15|2|||10|10|e|3
Juniperus excelsa|Grecian Juniper|c|20||||10|10|e|2
Juniperus horizontalis|Creeping Juniper|s|1|3|||||e|2
Juniperus monosperma|One-Seed Juniper|u|8||4|4|10|10|e|3
Juniperus occidentalis|Western Juniper|c|15||||10|10|e|2
Juniperus osteosperma|Utah juniper|u|8||||10|10|e|2
Juniperus oxycedrus|Prickly Juniper|c|15||||||e|
Juniperus phoenicea|Phoenician Juniper|u|7|||||||2
Juniperus recurva|Himalayan Juniper|c|12|6|||10|10|e|1
Juniperus rigida|Temple Juniper|u|8|8|||10|10|e|2
Juniperus sabina|Savine|s|4|4|4|4|||e|
Juniperus scopulorum|Rocky Mountain Juniper|u|8|4|4|5|10|10|e|2
Juniperus silicicola|Southern Redcedar|c|20|8|4|5|10|10|e|2
Juniperus squamata|Flaky Juniper|s|4|5|||||e|
Juniperus tetragona||u|||||10|10|e|2
Juniperus virginiana|Pencil Cedar|c|20|8|4|5|10|10|e|2
Jurinea dolomiaea||h|0.5||8|9||||
Jussieva repens||h||||||||
Justicia californica|Chuparosa|s|1.5|||||||4
Justicia gendarussa||s|1||||||d|
Justicia procumbens||h|0.3|||||||2
Kadsura coccinea||l|||5|7|8|11|e|2
Kadsura heteroclita||l|10||6|8|9|12|e|2
Kadsura japonica||l|3.5||6|9|||e|2
Kadsura longepedunculata||l|3.5||7|9|10|12|e|2
Kadsura oblongifolia||l|||7|9|10|11|e|2
Kalimeris incisa||h|1.5||8|10||||1
Kalimeris laureana||h|1.5||8|10||||1
Kalimeris pinnatifida|Japanese  Aster|h|1.5||8|10||||1
Kalmia angustifolia|Sheep Laurel|s|1.5|1.5|6|6|||e|
Kalmia latifolia|Mountain Laurel|s|3|3|5|6|||e|
Kalmia polifolia|Swamp Laurel|s|0.5|0.5|4|4|||e|
Kalopanax sciadophylloides||u|||||||d|1
Kalopanax septemlobus|Tree Aralia|c|25||8|9|||d|2
Kerria japonica|Bachelor's Button|s|2|2|4|5|||d|1
Keteleeria davidiana||c|30||3|3|||e|
Khaya anthotheca|White Mahogany|c|50|30|||||d|
Khaya senegalensis|Dryzone Mahogany|c|25|20|||||d|2
Kickxia elatine|Fluellen|h|0.5||7|10||||
Kinugasa japonica|Kinugasaso|h|0.5|||||||1
Kirkophytum lyallii||h|0.2|||||||1
Knautia arvensis|Field Scabious|h|1|0.4|7|9||||
Knightia excelsa|Rewarewa|c|20|4|7|8|||e|1
Kniphofia uvaria|Red Hot Poker|h|2|1|8|9|||e|
Koeberlinia spinosa|Allthorn|s|3|||||||2
Koeleria macrantha|June Grass|h|0.7||6|7||||3
Koelreuteria paniculata|Golden Rain Tree|c|10|10|7|8|9|10|d|2
Kosteletzkya pentacarpos||h|1|||||||3
Krascheninnikovia lanata|Winterfat|s|1.2|||||||1
Kuhnia eupatorioides||h|0.2|||||||
Kummerowia stipulacea|Korean Lespedeza|h|0.4||8|9||||
Kummerowia striata|Common Lespedeza|h|0.2||8|9|10|11||2
Kunzea muelleri||s|0.9||||||e|1
Kunzea pomifera||s|||||||e|1
Lablab purpureus|Hyacinth Bean|l|2||7|9|9|10||4
Laburnum alpinum|Scotch Laburnum|u|5|6|5|6|||d|
Laburnum anagyroides|Laburnum|u|6|6|5|6|||d|
Lachnanthes carolina|Red Root|h|1|||||||
Lactuca biennis|Tall Blue Lettuce|h||||||||
Lactuca canadensis|Canada Lettuce|h|2.2||7|9||||3
Lactuca capensis||h|0.5|||||||1
Lactuca debilis||h||0.5||||||3
Lactuca formosana||h||||||||1
Lactuca indica|Indian Lettuce|h|1.2|||||||3
Lactuca indica dracoglossa||h|1|||||||2
Lactuca indica laciniata||h|1.2|||||||3
Lactuca ludoviciana|Louisiana Lettuce|h|1.5|||||||3
Lactuca perennis|Perennial Lettuce|h|0.6|0.3|6|8||||3
Lactuca pulchella|Blue Lettuce|h|1.1|||||||4
Lactuca quercina|Wild Lettuce|h|1|||||||2
Lactuca raddeana||h|0.6|||||||2
Lactuca sativa|Lettuce|h|0.9|0.3|7|8|8|9||3
Lactuca sativa angustana|Celtuce|h|0.6|||||||3
Lactuca sativa capitata|Cabbage Lettuce|h|0.9|0.3|7|8||||3
Lactuca sativa crispa|Cutting Lettuce|h|0.9|0.3|7|8||||3
Lactuca sativa longifolia|Cos Lettuce|h|0.9|0.3|7|8||||3
Lactuca serriola|Prickly Lettuce|h|1.6|0.3|7|9||||3
Lactuca sibirica|Prickly lettuce|h|1|||||||2
Lactuca triangulata||h|1|||||||1
Lactuca virosa|Wild Lettuce|h|1.8||7|9||||1
Lacunaria jenmanii|Moela de mutum|c|10|8|||||e|4
Lagarostrobus colensoi||u|||||||e|
Lagarostrobus franklinii|Huon Pine|c|15||||||e|2
Lagenaria siceraria|Bottle Gourd|l|9||8|9||||3
Lagerstroemia indica|Crepe Myrtle|s|5|5|7|9|||d|
Lagochilus inebrians|Intoxicating Mint|s|1||||||d|1
Lagoecia cuminoides|Wild Cumin|h|0.3|||||||1
Lallemantia iberica||h|0.5||7|8|8|9||3
Lamium album|White Dead Nettle|h|0.6|1|5|12||||2
Lamium amplexicaule|Clasping henbit|h|0.4||4|8||||4
Lamium galeobdolon|Yellow Archangel|h|0.3|1|5|6||||2
Lamium purpureum|Red Dead Nettle|h|0.3|0.2|3|10||||2
Lancea tibetica||h|0.1||5|7||||
Landolphia heudelotii|Guinea gumvine|l|15|0.3||||||3
Landolphia kirkii|Sand apricot-vine|l|15|0.3|||||e|2
Lansium domesticum|Langsat|c|15|12|||||e|4
Lantana camara|Wild Sage|s|1.8|1.8|||||e|2
Lapageria rosea|Chilean Bellflower|l|5|5|7|12|9|10|e|3
Laportea bulbifera||h|0.6||7|8||||3
Laportea canadensis|Canadian Wood Nettle|h|1|1|5|8||||3
Laportea macrostachya||h|0.8||6|7||||3
Lapsana apogonoides||h|0.3|||||||1
Lapsana communis|Nipplewort|h|0.9|0.3|6|9||||2
Lapsana humilis||h|0.3|||||||1
Lardizabala biternata|Zabala Fruit|l|3.5||12|2|||e|3
Laretia acaulis|Cushion Bolax|s|0.1|||||||
Larix decidua|Larch|c|45|15|4|5|||d|2
Larix gmelinii|Dahurian Larch|c|30||5|6|||d|
Larix kaempferi|Japanese Larch|c|45|8|3|3|||d|
Larix laricina|Tamarack|c|18||3|4|||d|2
Larix lyallii|Sub-Alpine Larch|c|25||||||d|1
Larix occidentalis|Western Larch|c|45||||||d|2
Larix potaninii|Larch|c|35||4|5|||d|
Larix sibirica|Siberian Larch|c|30||4|5|||d|
Larix x marschlinsii|Dunkeld Hybrid Larch|c|50||||||d|
Larrea tridentata|Creosote Bush - Chaparral|s|4||||||e|1
Laser trilobum|Gladich|h|1.2|||||||2
Laserpitium latifolium|Laserwort|h|1.5||6|8||||1
Laserpitium prutenicum||h|0.9|||||||
Laserpitium siler||h|1|||||||1
Lasthenia californica subsp. californica|California Goldfields|h|0.4|||||||3
Lasthenia glabrata|Yellowray Goldfields|h|0.3||5|7||||1
Lathyrus alatus||h|0.6||5|6|6|8||1
Lathyrus aphaca|Yellow-Flowered Pea|h|0.9||6|8|8|9||1
Lathyrus cicera|Chickling Vetch|h||||||||1
Lathyrus davidii||h|1.2||7|8|8|9||1
Lathyrus graminifolius|Grassleaf Peavine|h|0.5|||||||2
Lathyrus japonicus|Beach Pea|h|0.6||5|8||||2
Lathyrus japonicus maritimus|Beach Pea|h|0.6||5|8|8|10||2
Lathyrus lanszwertii|Thickleaf|h|0.5|||||||2
Lathyrus latifolius|Everlasting Sweetpea|l|3|2|7|9|8|10||2
Lathyrus linifolius montanus|Bitter Vetch|h|0.6||6|7|8|9||2
Lathyrus nervosus|Lord Anson's Pea|l|0.5||6|9|8|10||2
Lathyrus ochroleucas|Cream Peavine|h|1|||||||1
Lathyrus ochrus|Cyprus Vetch|h|0.6||3|6|8|9||1
Lathyrus odoratus|Sweet Pea|l|2||7|9||||1
Lathyrus ornatus|Bush Vetchling|h|0.3|||||||1
Lathyrus palustris|Slenderstem Peavine|l|1.2||7|8||||1
Lathyrus polymorphus|Plains Peavine|h|0.9||6|7|7|8||2
Lathyrus pratensis|Meadow Vetchling|h|1.2||5|8||||
Lathyrus quinquenervius||h|0.6||5|7|8|9||1
Lathyrus sativus|Chickling Pea|h|0.6||6|7|8|9||2
Lathyrus sylvestris|Flat pea|l|1.5|0.2|||||d|
Lathyrus tuberosus|Earthnut Pea|h|1.2||6|7||||5
Laurelia novae-zealandiae|Pukatea|c|10||||||e|
Laurelia sempervirens|Chilean Laurel|c|15|15|4|4|||e|2
Laurus nobilis|Bay Tree|c|12|10|4|5|||e|3
Lavandula angustifolia|English Lavender|s|1.2|1|7|9|||e|2
Lavandula dentata|French Lavender|s|1|1|7|8|||e|
Lavandula latifolia|Spike Lavender|s|0.4||||||e|2
Lavandula multifida|Fernleaf Lavender|s|0.5|||||||
Lavandula stoechas|French Lavender|s|0.8|0.8|5|8|||e|
Lavandula x intermedia|Lavender|s|1.2|1|7|9|||e|2
Lavatera arborea|Tree Mallow|h|3|0.5|7|9||||2
Lavatera cachemiriana|Lavatera|h|2.4|1|7|8||||2
Lavatera plebeia|Lavatera|h|1.5|||||||2
Lavatera species|Tree Lavatera|s|2.4||||||e|2
Lavatera thuringiaca|Lavatera|h|1.8|1||||||3
Lavatera trimestris|Annual mallow|h|0.8|0.5|7|9||||2
Lawsonia inermis|Henna|s|7|7|||||e|
Layia glandulosa|White Tidytips|h|0.4||7|8||||2
Layia platyglossa|Coastal Tidytips|h|0.3||7|9||||1
Lecythis corrugata|Mahot rouge|c|25|20|||||e|3
Lecythis minor|Coco de mono|c|15|15|||||e|4
Lecythis ollaria|Monkey Pot. Sapucaia nut|c|35|35|||||e|3
Lecythis pisonis|Paradise Nut. Brazilian Monkey Pot|c|40|30|||||d|3
Lecythis zabucajo|Sapucaia. Sapucaia nut|c|30|30|||||d|3
Ledebouriella seseloides|Fang Feng|h|0.3|||||||1
Ledum columbianum|Labrador tea|s|1||5|5|||e|2
Ledum glandulosum|Labrador Tea|s|1.5||5|5|||e|2
Ledum groenlandicum|Labrador Tea|s|1.5|1.5|4|6|||e|2
Ledum palustre|Wild Rosemary|s|1||4|6|||e|2
Legousia pentagonia||h|0.3||7|8||||2
Legousia speculum-veneris|Venus' Looking Glass|h|0.3||5|7||||2
Leibnitzia anandria||h|0.2||5|6||||1
Leichhardtia leptophylla|Milk Vine|l||||||||1
Leitneria floridana|Corkwood|s|6||3|3|||d|
Lemna gibba|Swollen Duckweed|h|0.1|||||||4
Lemna minor|Duckweed|h|0.1||6|7||||3
Lemna trisulca|Star Duckweed|h|||5|7||||
Lens culinaris|Lentil|h|0.5|||||||5
Lens ervoides||h|0.3|||||||1
Leontice leontopetalum|Rakaf|h|0.5||4|5||||1
Leontodon hispidus|Rough Hawkbit|h|0.5||6|9||||2
Leontopodium alpinum|Edelweiss|h|0.2|||||||
Leontopodium discolor||h|0.2|||||||1
Leonurus cardiaca|Motherwort|h|1|0.5|7|9||||2
Leonurus japonicus||h|0.9||7|9||||
Leonurus macranthus||h|1||7|9||||1
Leonurus sibiricus|Chinese Motherwort|h|1|0.6|7|9||||2
Leopoldinia piassaba|Piassaba|c|10|8|||||e|2
Lepidium apetalum||h|0.3||4|8||||2
Lepidium campestre|Pepperwort|h|0.8||5|8||||2
Lepidium chilense||h||||||||1
Lepidium densiflorum|Miner's pepperweed|h|0.6||5|7||||4
Lepidium diffusum||h||||||||2
Lepidium fremontii|Desert Pepperweed|h|0.5|||||||2
Lepidium graminifolium|Grassleaf pepperweed|h|0.1||6|7||||2
Lepidium hyssopifolium|Hyssopleaf pepperweed|h||||||||1
Lepidium iberis||h|0.3|||||||1
Lepidium incisum||h|0.2|||||||1
Lepidium intermedium||h|0.3|||||||2
Lepidium lasiocarpum|Shaggyfruit pepperweed|h|0.3|||||||4
Lepidium latifolium|Broadleaved pepperweed|h|1.5|1|6|7||||3
Lepidium meyenii|Maca|h|0.1|0.3||||||5
Lepidium montanum|Mountain pepperweed|h|0.6|||||||2
Lepidium nitidum|Shining Pepperweed|h|0.3|||||||2
Lepidium oleraceum||h||||||||2
Lepidium perfoliatum|Shield pepperweed|h|0.6||5|6||||4
Lepidium rotundum|Veined Peppercress|h|0.2|||||||2
Lepidium ruderale|Narrow Leaved Peppergrass|h|0.3||5|7||||2
Lepidium sativum|Cress|h|0.5||6|7||||3
Lepidium spp.|Perennial Lepidium|h|1.2|2||||||5
Lepidium thurberi|Thurber's pepperweed|h|0.5|||||||3
Lepidium virginicum|Virginia pepperweed|h|0.8||5|10||||4
Lepidogrammitis drymoglossoides||h||||||||
Lepidosperma gladiatum|Coast Sword-Sedge|h|1.5|1.5||||||
Lepidothamnus intermedius|Yellow Silver Pine|c|10||||||e|
Lepironia articulata|Grey sedge|h|1.5|0.1|||||e|
Leplaea cedrata|Scented Guarea|c|45|30|||||e|
Leplaea thompsonii|Black Guarea|c|35|30|||||e|
Leptadenia hastata|Akamongot|l|1.5|0.2|||||e|4
Leptocarpus similis||h||||||||
Leptomeria acida|Native Currant|s|3|||||||1
Leptomeria aphylla||h||||||||
Leptomeria drupacea||h||||||||
Leptospermum ericoides||s|3||5|5|||e|1
Leptospermum laevigatum|Coast Tea Tree|s|9||||||e|1
Leptospermum lanigerum|woolly tea-tree|s|5||6|8|||e|2
Leptospermum liversidgei|Lemon-Scented Tea Tree|s|4||6|7|||e|2
Leptospermum petersonii|Lemon Tea Tree|s|4.5||||||e|1
Leptospermum polygalifolium||s|3|3|7|8|||e|1
Leptospermum scoparium|Tea Tree|s|5|3|5|6|||e|3
Lespedeza bicolor|Lespedeza|s|3||8|9|10|11|d|3
Lespedeza buergeri||s|1.5||7|8|||d|1
Lespedeza capitata|Roundhead Lespedeza|s|1||8|10|||d|1
Lespedeza cuneata|Chinese Lespedeza|s|1||8|9|||d|1
Lespedeza cyrtobotrya|Leafy lespedeza|s|2||8|8|||d|1
Lespedeza floribunda||s|0.6||8|9|||d|1
Lespedeza formosa|Oriental lespedeza|s|2||9|9|||d|
Lespedeza juncea|Chinese Lespedeza|s|1.2||9|9|||d|1
Lespedeza maximowiczii||s|3.5||8|8|||d|
Lespedeza pilosa||h|0.6|0.5|8|9||||1
Lespedeza tomentosa||h|1||8|9||||1
Lesquerella fendleri|Bladder Pod|h|0.4|||||||
Lesquerella hybrids|Perennial Lesquerella|h|0.6|0.8||||||2
Lesquerella intermedia|Bladder Pod|h||||||||
Letestua durissima|Kong-Afane|c|40|30|||||e|
Leucaena diversifiolia|Ipil-ipil|c|15|15|||||d|
Leucaena leucocephala|Leucaena|c|10|10|||||e|3
Leucanthemum maximum|Shasta Daisy|h|0.8||7|8||||
Leucanthemum vulgare|Ox-Eye Daisy|h|0.6||6|8||||4
Leucas cephalotes|Spiderwort|h|0.9|||||||1
Leucas lanata||h|0.5|||||||1
Leucocrinum montanum|Sand Lily|h|0.2||5|6||||1
Leucojum aestivum|Summer Snowflake|t|0.5|0.1|5|5||||1
Leucojum vernum|Spring Snowflake|t|0.2|0.1|3|4||||
Leucopogon lanceolatus||s|3||||||e|1
Leucopogon leptospermoides||s|||||||e|1
Leucopogon montanus||s|0.6||||||e|1
Leucopogon suaveolens|Mingmingi|h||||||||
Leucothoe axillaris|Coastal Doghobble|s|1.8||4|5|||e|
Leucothoe grayana||s|1.2||6|7|||e|
Levisticum officinale|Lovage|h|1.8|1|7|8|8|9||3
Lewisia brachycalyx|Southwestern bitterroot|h|0.2||5|5||||5
Lewisia columbiana|Columbian Bitterroot|h|0.2|0.2|5|6|||e|2
Lewisia pygmaea|Dwarf Bitterroot or Pigmy Bitterroot|h|0.2|||||||4
Lewisia rediviva|Mountain bitterroot|h|0.1|0.1|6|6||||5
Leycesteria formosa|Himalayan Honeysuckle|s|2.5|2.5|6|9|10|11|d|2
Leymus arenarius|Lyme Grass|h|1.2|2|5|7|9|10||2
Leymus cinereus|Basin Wildrye|h|1.5|||||||2
Leymus condensatus|Giant Wild Rye|h|2||5|7|9|10||2
Leymus racemosus|Volga Wild Rye|h|1.2||7|9|9|10||3
Leymus triticoides|Beardless wildrye|h|1.2||5|7|9|10||3
Liatris chapmanii|Chapman's Blazing Star|h||||||||
Liatris punctata|Snakeroot|h|0.6||8|9||||1
Liatris scariosa|Devil's Bite|h|0.8||8|9||||
Liatris spicata|Gayfeather|h|0.6|0.3|9|9||||
Liatris squarrosa|Scaly blazing star|h|0.9||8|9||||
Libocedrus bidwillii||c|20||||||e|
Libocedrus plumosa|Kawaka|u|9||||||e|
Libocedrus uvifera||c|20||||||e|
Licania rigida|Oiticica|c|12|12|||||e|
Ligularia amplexicaulis||h|1||||||e|
Ligularia hiberniflorum||h|0.5||||||e|1
Ligularia hodgsonii||h|0.7|0.5|7|8||||1
Ligularia intermedia||h|1||7|10||||1
Ligularia japonica||h|1.5|1|6|6|||e|1
Ligularia sibirica||h|1|0.5|7|10||||1
Ligusticum brachylobum||h|1||7|8||||
Ligusticum canadense|Canadian Licorice Root|h||||||||2
Ligusticum canbyi|Osha|h|1.2|1||||||3
Ligusticum filicinum|Fernleaf Licorice Root|h||||||||
Ligusticum hultenii|Hulten's Licorice Root|h||||||||2
Ligusticum jeholense||h|0.7||8|9||||
Ligusticum mutellina|Mountain Lovage|h|0.5|||||||1
Ligusticum porteri|Osha|h|1.5|0.6||||||1
Ligusticum scoticum|Scottish Lovage|h|0.6||7|8|8|9||3
Ligusticum sinense|Chuang Xiong|h|1|0.6|7|8||||
Ligusticum wallichii|Chuan Xiong|h|1||7|9||||
Ligustrum delavayanum||s|3||6|6|||e|
Ligustrum indicum||s|3||6|7|||e|1
Ligustrum japonicum|Japanese Privet|s|5|6|8|9|||e|1
Ligustrum lucidum|Chinese Privet|s|10|3|8|9|||e|1
Ligustrum obtusifolium|Border privet|s|3||7|7|||e|2
Ligustrum ovalifolium|Privet|s|4|3|7|7|||e|
Ligustrum sinense|Chinese Privet|s|3||7|7|||e|
Ligustrum vulgare|Privet|s|3|3|6|7|||e|
Lilaea scilloides|Awl-leaf lilaea|h|0.3||7|8||||
Lilium amabile||t|1|0.3|7|7||||2
Lilium auratum|Golden-Rayed Lily|t|1.8||8|9||||3
Lilium brownii|Hong Kong Lily|t|1.2||7|7||||3
Lilium bulbiferum|Fire Lily|t|1.2||6|7||||3
Lilium callosum||t|1||8|8||||2
Lilium canadense|Meadow Lily|t|1.5||7|7||||3
Lilium canadense editorum|Meadow Lily|t|1.5||7|7||||3
Lilium canadense flavum|Meadow Lily|t|1.5|0.3|7|7||||3
Lilium candidum|Madonna Lily|t|1|0.3|7|7||||3
Lilium cernuum||t|0.6|0.3|6|7||||2
Lilium columbianum|Columbia Tiger Lily|t|1.5|0.3|7|8||||3
Lilium concolor|Morning Star Lily|t|0.6|0.3|6|7||||2
Lilium dauricum||t|1|0.3|6|7||||2
Lilium davidii||t|1|0.3|7|8||||2
Lilium distichum||t|1|0.3|7|7||||2
Lilium formosanum|Formosa lily|t|1|0.3|8|10||||2
Lilium formosanum pricei||t|0.1|0.2|8|10||||2
Lilium hansonii||t|1.2||6|7||||2
Lilium henryi|Henry's lily|t|1.8|0.3|7|8||||2
Lilium japonicum|Bamboo Lily|t|1||7|7||||2
Lilium japonicum platyfolium|Bamboo Lily|t|1|0.3|7|7||||2
Lilium kelleyanum|Kelley's Lily|t|1|0.3|7|8||||2
Lilium lancifolium|Tiger Lily|t|1.2|0.3|8|9||||4
Lilium leichtlinii||t|1.2|0.3|7|8||||2
Lilium leichtlinii maximowiczii||t|1.2||7|8||||2
Lilium longiflorum|White Trumpet Lily|t|1|0.3|7|8||||3
Lilium maculatum||t|0.6|0.2|7|8||||2
Lilium martagon|Turk's Cap Lily|t|1.2|0.3|6|7||||2
Lilium medeoloides||t|0.8||7|7||||2
Lilium monanthum||t||||||||2
Lilium nanum||t|0.5|0.2|7|8||||2
Lilium nepalense||t|1||6|7||||2
Lilium nobilissimum||t|1.7||6|6||||2
Lilium pardalinum|Panther Lily|t|2|0.3|7|7||||2
Lilium philadelphicum|Wood Lily|t|1|0.3|6|7||||3
Lilium pomponium||t|1.2|0.3|6|7||||2
Lilium pumilum|Coral Lily|t|0.5|0.2|6|6||||2
Lilium rubellum||t|0.6||5|6||||2
Lilium sargentiae||t|1.5|0.3|7|7||||2
Lilium species||t|1|||||||2
Lilium speciosum|Oriental Lily|t|1.2|0.3|8|9||||2
Lilium superbum|Swamp Lily|t|2.4|0.3|8|9||||3
Lilium tsingtauense||t|1.2|0.3|7|7||||2
Lilium wallichianum||t|1.8|0.3|8|9||||2
Limnanthes alba|Meadowfoam|h|0.2||5|6||||
Limnanthes douglasii|Poached Egg Plant|h|0.3|0.2|5|8||||
Limnocharis flava|Sawah Lettuce|h|0.6|0.6|||||e|4
Limonium carolinianum|Sea Lavender|h|0.6||8|10||||
Limonium ornatum||h|1|||||||1
Limonium tetragonum||h|0.5||9|9||||1
Limonium thouinii||h|0.2||5|5||||1
Limonium vulgare|Sea Lavender|h|0.3||7|10||||
Linaria canadensis|Blue Toadflax|h|0.6|||||||
Linaria vulgaris|Yellow Toadflax|h|0.6|0.6|7|10||||1
Lindera assamica||u|||||||e|
Lindera benzoin|Spice Bush|s|3|3|4|4|||d|3
Lindera glauca|Grayblue Spicebush|s|5|||||||2
Lindera megaphylla||c|10||||||e|
Lindera obtusiloba||s|6|6|3|4|||d|2
Lindera praecox||s|7.5||4|5|||d|
Lindera pulcherrima||u|7||||||e|
Lindera strychnifolia||s|9||||||e|
Lindera umbellata||s|3||4|5|||d|1
Lingnania chungii|Clumping Bamboo|s|8|4|||||e|
Linnaea borealis|Twinflower|s|0.2|1|5|8|||e|1
Linum bienne|Pale Flax|h|0.6|0.2|5|9||||
Linum catharticum|Purging Flax|h|0.3||6|9||||
Linum crepitans||h|0.6|||||||
Linum humile||h|0.6|||||||1
Linum hybrids|Perennial Flax|h|0.8|0.2||||||4
Linum lewisii|Western Blue Flax|h|0.6|||||||4
Linum marginale|Native Flax|h|0.6|||||||1
Linum monogynum||h|0.6|0.3|6|7||||
Linum perenne|Perennial Flax|h|0.3|0.2|6|7|8|8||3
Linum strictum||h|0.4|||||||
Linum usitatissimum|Flax|h|0.7|0.2|6|7|8|9||4
Liparis japonica||h|0.3|||||||1
Lippia graveolens|Mexican Oregano|s|2|2|||||e|4
Liquidambar formosana|Formosan Gum|c|12|10|5|5|||d|
Liquidambar orientalis|Oriental Sweet Gum|c|10|4|5|5|||d|2
Liquidambar styraciflua|Sweet Gum|c|25|15|5|5|||d|2
Liriodendron tulipifera|Tulip Tree|c|30|12|6|7|||d|1
Liriope graminifolia|Lilyturf|h|0.3||6|8|||e|2
Liriope minor||h|0.3||6|7|||e|2
Liriope muscari|Lilyturf|h|0.3|0.5|9|10|||e|2
Liriope spicata|Lily Turf|h|0.3|0.4|8|9|||e|2
Lissanthe sapida||s|1|2|||||e|1
Lissanthe strigosa||s|0.6||||||e|
Litchi chinensis|Lychee|c|12|12|||||e|5
Lithocarpus corneus||c|15||||||e|1
Lithocarpus densiflorus|Tanbark Oak|c|10|10|4|5|||e|2
Lithocarpus edulis||u|9||||||e|1
Lithocarpus glaber|Japanese Oak|u|7||||||e|1
Lithocarpus pachyphylla||c|25||5|6|9|10|e|2
Lithospermum canescens|Paint Indian|h|0.2||5|6||||1
Lithospermum caroliniense|Hairy Puccoon|h|1|||||||
Lithospermum erythrorhizon|Lithospermum|h|0.7|0.3|6|9||||
Lithospermum incisum|Puccoon|h|0.4||6|6||||1
Lithospermum multiflorum|Purple stoneseed|h|0.7||7|8||||1
Lithospermum officinale|Gromwell|h|0.8||6|7||||1
Lithospermum ruderale|Mountain Gromwell|h|0.7|||||||1
Litsea calophylla|Tagutugan|c|15|12|||||e|3
Litsea citrata||u|||||||d|1
Litsea cubeba|Mountain Pepper|s|7||3|4|8|9|d|2
Litsea glutinosa|Indian Laurel. Brown bollygum|c|15|12|||||e|2
Litsea umbrosa||u|||||||e|
Livistona australis|Cabbage Palm|c|20|6|||||e|2
Lobelia cardinalis|Cardinal Flower|h|1|0.3|7|8||||
Lobelia dortmanna|Water Lobelia|h|0.3||7|8||||
Lobelia inflata|Indian Tobacco|h|0.6|0.3|7|8||||
Lobelia radicans||h|0.2|||||||
Lobelia sessilifolia||h|0.7|0.3|8|8||||1
Lobelia siphilitica|Great Blue Lobelia|h|1|0.3|8|9||||
Lobelia spicata|Pale Spike|h|1|0.3|6|8||||
Lobelia tupa|Devil's Tobacco|h|2|1|9|10||||
Lobularia maritima|Sweet Alyssum|h|0.2|0.3|6|10||||1
Lolium multiflorum|Italian Ryegrass|h|0.3||5|9||||
Lolium perenne|Perennial Ryegrass|h|1||||||e|1
Lolium temulentum|Darnel Ryegrass|h|1||6|8||||1
Lomandra longifolia|Longleaf Mat-Rush|h|1|||||||2
Lomatium ambiguum|Wyeth Biscuitroot|h|0.6||6|6||||4
Lomatium bicolor|Wasatch springparsley|h|0.6|||||||4
Lomatium canbyi|Biscuitroot|h||||||||4
Lomatium cous|Cous biscuitroot|h|0.6|0.1||||||5
Lomatium dissectum|Carrotleaf biscuitroot|h|1|||||||2
Lomatium eurycarpum||h||||||||2
Lomatium farinosum|Northern Biscuitroot|h||||||||3
Lomatium foeniculaceum|Desert Biscuitroot|h|0.5|||||||5
Lomatium gayeri|Biscuitroot|h|0.5|||||||4
Lomatium gormanii|Gorman's biscuitroot|h|0.2|||||||3
Lomatium grayi|Gray's biscuitroot|h|0.7|||||||4
Lomatium macrocarpum|Bigseed Biscuitroot|h|0.6|||||||5
Lomatium nevadense|Nevada biscuitroot|h|0.6|||||||4
Lomatium nudicaule|Barestem biscuitroot|h|0.6|0.6||||||4
Lomatium simplex|Simple Biscuitroot|h|0.6|||||||4
Lomatium triternatum|Nineleaf Biscuitroot|h|0.7|||||||4
Lomatium utriculatum|Common Lomatium|h||||||||3
Lonchocarpus nicou|Barbasco|l|10|2|||||e|
Lonchocarpus urucu|Barbasco|l|12|2|||||e|
Lonicera affinis||l|7||5|7|||e|1
Lonicera angustifolia|Narrow-leafed honeysuckle|s|2.7||4|5|7|8|d|4
Lonicera caerulea|Sweetberry honeysuckle|s|2||4|5|||d|4
Lonicera canadensis|Fly Honeysuckle|s|1.5||4|5|||d|1
Lonicera caprifolium|Italian Honeysuckle|l|6|6|8|9|10|11|d|1
Lonicera chrysantha|Honeysuckle|s|4||5|6|||d|1
Lonicera ciliosa|Orange Honeysuckle|l|10||6|6|8|8|e|2
Lonicera gracilipes||s|1.8||5|5|||d|1
Lonicera gracilipes glabra||s|1.8||5|5|||d|1
Lonicera henryi||l|6||6|7|||e|1
Lonicera involucrata|Black Twinberry|s|1.2||5|5|7|9|d|2
Lonicera japonica|Japanese Honeysuckle|l|5|5|6|7|||e|2
Lonicera morrowii|Morrow's honeysuckle|s|2|3|5|6|||d|1
Lonicera nitida|Boxleaf Honeysuckle|s|3|3|||||e|
Lonicera periclymenum|Honeysuckle|l|4.5||6|8|||d|1
Lonicera pileata|Privet honeysuckle|s|0.2|2|5|5|||e|
Lonicera quinquelocularis||s|5||6|6|||d|
Lonicera sempervirens|Trumpet Honeysuckle|s|5||6|6|||e|
Lonicera utahensis|Utah Honeysuckle|s|1.5||4|5|||d|1
Lonicera venulosa||s|1.5||4|5|||d|2
Lonicera villosa|Mountain fly honeysuckle|s|1.5||4|5|||d|3
Lonicera villosa solonis||s|0.8||4|5|||d|3
Lophira alata|Niam Tree|c|40|30|||||e|2
Lophomyrtus bullata||s|5|3|5|6|||e|2
Lophomyrtus x ralphii||s|5|3|5|6|||e|2
Lophostemon confertus|Vinegar Tree|c|30|20|||||e|
Loropetalum chinense|Fringe Flower|u|2|1.2|2|4|||e|
Lotus corniculatus|Bird's Foot Trefoil|h|0.3|0.5|6|9|8|10||1
Lotus edulis||h|0.1|0.4|6|10|7|10||3
Lotus halophilus|Greater Bird's Foot Trefoil|h|0.6|||||||1
Lotus tetragonolobus|Asparagus Pea|h|0.3|0.3|6|8|9|10||3
Lotus uliginosus|Greater Bird's Foot Trefoil|h|0.4||6|9||||
Ludwigia palustris|Water Purslane|h|0.5|||||||
Luffa aegyptiaca|Loofah|l|15|0.5|||||e|2
Luma apiculata|Arrayan|s|6|4|7|10|10|11|e|3
Lunaria annua|Honesty|h|0.6|0.3|5|7|6|8||2
Lupinus albus|White Lupin|h|1.2|0.3|6|7|8|9||4
Lupinus albus graecus||h|1|||||||4
Lupinus angustifolius|Blue Lupin|h|1|0.3|6|8|8|9||4
Lupinus arboreus|Tree Lupin|s|1.5|1.2|5|8|||e|
Lupinus hirsutus||h||||||||2
Lupinus littoralis|Seashore Lupine|h|0.5|0.5|6|10||||2
Lupinus luteus|Yellow Lupin|h|0.6|0.3|6|7|8|9||3
Lupinus mutabilis|Pearl Lupin|h|1.5|0.3|6|8|8|9||5
Lupinus nootkatensis|Blue Lupine|h|0.7|||||||3
Lupinus perennis|Sundial Lupine|h|0.6||6|7||||3
Lupinus polyphyllus|Big-Leaf Lupin|h|1.5||7|8||||1
Lupinus tauris||s||||||||
Lupinus termis|White Lupin|h|1|||||||2
Luzula capitata||h|0.3|||||||2
Lychnis flos-cuculi|Ragged Robin|h|0.6|0.3|5|9||||
Lychnis fulgens|Brilliant campion|h|0.6||6|8||||1
Lycium afrum||s|2||5|6|||d|1
Lycium andersonii|Anderson's Wolfberry|s|3||||||d|5
Lycium arabicum||s|||||||d|1
Lycium australe||s|1||||||d|1
Lycium barbarum|Goji|s|2.5|4|6|8|8|10|d|4
Lycium berlandieri|Berlandier's wolfberry|s|3||||||d|5
Lycium carolinianum|Christmas Berry|s|1.5||||||e|3
Lycium chinense|Chinese Boxthorn|s|2.5|2|6|8|||d|4
Lycium europaeum|European tea-tree|s|4||6|8|||d|3
Lycium ferocissimum|African Boxthorn|s|3|||||||
Lycium fremontii|Fremont's Wolfberry|s|3||||||d|5
Lycium pallidum|Pale Wolfberry|s|3||5|8|||d|5
Lycium ruthenicum||s|2||||||d|3
Lycium schweinfurthii||s|2||||||d|2
Lycium torreyi|Torrey's wolfberry|s|3||||||d|5
Lycopersicon esculentum|Tomato|h|2|0.4|6|9|8|10||4
Lycopersicon peruvianum||h|||6|9|8|10||2
Lycopersicon pimpinellifolium|Currant Tomato|h|1|0.5|6|9|8|10||4
Lycopodium annotinum|Stiff Club Moss|h|0.5|1|||||e|
Lycopodium campanulatum||h||||||||
Lycopodium clavatum|Common Club Moss|h|0.1|1|||||e|
Lycopodium complanatum|Ground Pine|h|0.1||||||e|
Lycopodium lucidulum|Shining Club Moss|h|0.2|||||||1
Lycopodium obscurum|Ground Pine|h|0.5|||||||
Lycopodium selago|Fir Clubmoss|h|0.3|||||||1
Lycopodium serratum|Club Moss|h|0.1|||||||
Lycopus americanus|American Bugleweed|h|0.5||7|9||||2
Lycopus amplectens|Clasping water horehound|h|1.2|||||||1
Lycopus asper|Rough Bugleweed|h|0.6|||||||3
Lycopus europaeus|Gypsywort|h|1||6|9||||1
Lycopus lucidus|Bugleweed|h|1||7|9||||1
Lycopus maackianus||h|0.6||7|9||||1
Lycopus uniflorus|Northern bugleweed|h|0.3|||||||3
Lycopus virginicus|Bugleweed|h|0.6|0.5|7|9||||2
Lycoris aurea|Golden Spider Lily|t|0.6|0.1|5|7||||
Lycoris radiata|Spider Lily|t|0.5|0.1|8|8||||2
Lycoris sanguinea|Spider Lily|t|0.5||7|8||||2
Lycoris squamigera|Resurrection Lily|t|0.7|0.2|8|9||||2
Lygeum spartum|Albardine|h|0.5|0.3|5|5||||
Lygodesmia grandiflora|Grand Rushpink|h|0.3|||||||3
Lygodesmia juncea|Desert Gum|h|0.4|||||||2
Lyonia ovalifolia||s|2|2|5|6|||d|
Lyonsia straminea||l|9|||||||
Lysichiton americanus|Yellow Skunk Cabbage|h|1|0.8|4|4||||3
Lysichiton camtschatcense||h|0.8|0.6|2|4||||1
Lysimachia barystachys|Manchurian yellow loosestrife|h|0.6||5|8||||1
Lysimachia christiniae|Jin Qian Cao|h|0.3|0.5|5|7||||
Lysimachia clethroides|Gooseneck Loosestrife|h|1|1|7|9||||1
Lysimachia eleutheroides||h||||||||3
Lysimachia foenum-graecum|Ling Xiang Cao|h|0.5||6|6||||
Lysimachia fortunei||h|0.5|0.4|6|8||||1
Lysimachia nemorum|Yellow Pimpernel|h|0.5||5|9|||e|
Lysimachia nummularia|Creeping Jenny|h|0.2|0.6|6|8|||e|1
Lysimachia paridiformis||h|0.3||7|8||||
Lysimachia quadrifolia|Whorled Yellow Loosestrife|h|0.6||6|8||||1
Lysimachia sikokiana||h|0.6|||||||
Lysimachia vulgaris|Yellow Loosestrife|h|1.2||4|9||||1
Lythrum portula|Water Purslane|h|0.2|0.3|6|10||||1
Lythrum salicaria|Purple Loosestrife|h|1|0.5|6|8||||2
Maackia amurensis|Chinese Yellow Wood|s|6|6|7|8|||d|1
Macadamia hildebrandii|Celebes nut|c|14|10|||||e|4
Macadamia integrifolia|Macadamia|c|10|10|||||e|4
Macadamia ternifolia|Macadamia Nut|u|8|6|||||e|4
Macadamia tetraphylla|Queensland Nut|c|10|10|||||e|4
Macleaya cordata|Plume Poppy|h|2|1|7|8||||
Maclura cochinchinensis|Cockspur Thorn|s|10|8|||||e|2
Maclura pomifera|Osage Orange|c|15|12|5|6|||d|1
Maclura tinctoria|Fustic Tree|c|20|15|||||d|2
Macromeria viridiflora|Giant Trumpets|h|0.9|||||||
Macrotomia perennis||h||||||||1
Macrozamia spp.|Burrawang|h|2|2|||||e|2
Madhuca longifolia|Butter Tree. Mahua|c|16|14|||||d|3
Madia densifolia|Showy Tarweed|h|0.8||7|8|8|9||2
Madia dissitiflora|Grassy Tarweed|h|0.8|0.2|7|8|8|9||2
Madia elegans|Common Madia|h|1.5||7|8|8|9||2
Madia glomerata|Mountain Tarweed|h|0.6||7|8|8|9||3
Madia sativa|Chile Tarweed|h|0.8||7|8|8|9||3
Magnolia acuminata|Cucumber Tree|c|20|10|5|7|||d|
Magnolia campbellii||c|20|8|4|5|||d|
Magnolia denudata|Lily Tree|c|10|10|3|5|||d|1
Magnolia dodecapetala|Bwapen mawon|c|35|30|||||e|
Magnolia grandiflora|Southern Magnolia|c|10|10|6|9|||e|2
Magnolia hypoleuca|Whitebark Magnolia|c|15|6|6|6|||d|2
Magnolia kobus|Kobus magnolia|c|12|7|4|5|||d|1
Magnolia liliiflora|Mu-Lan|s|3|4|4|6|||d|
Magnolia macrophylla|Bigleaf Magnolia|c|10|10|6|6|||d|
Magnolia officinalis|Hou Po|c|20|12|5|6|||d|
Magnolia stellata|Star Magnolia|s|5|5|3|4|||d|1
Magnolia virginiana|Laurel Magnolia|c|10|6|6|9|||d|1
Mahoberberis aquisargentii||s|2|2|1|3|||e|1
Mahonia aquifolium|Oregon Grape|s|2|1.5|1|5|8|9|e|3
Mahonia bealei|Beale's barberry|s|2|2|1|3|4|5|e|3
Mahonia confusa||s|1.5|2|10|12|4|6|e|3
Mahonia flavida||s|2||4|5|||e|2
Mahonia fortunei|Fortune's Mahonia|s|2|3|10|12|||e|3
Mahonia fremontii|Mahonia|s|2.5|2|4|5|||e|4
Mahonia ganpinensis||s|||||||e|1
Mahonia gracilipes||s|1.5|2|||||e|2
Mahonia gracilis|Mexican Barberry|s|1.5||2|3|||e|2
Mahonia haematocarpa|Red barberry|s|3||5|5|||e|4
Mahonia japonica||s|2|3|2|4|4|6|e|3
Mahonia lomariifolia|Chinese hollygrape|s|5|3|1|3|5|6|e|3
Mahonia napaulensis||s|2.5|3|3|4|||e|3
Mahonia nervosa|Oregon Grape|s|0.6|1|2|4|||e|3
Mahonia nevinii|Nevin's barberry|s|2.4||4|5|||e|3
Mahonia pinnata|California Barberry|s|1.8||4|5|||e|3
Mahonia pumila|Dwarf Barberry|s|0.3|2|4|5|||e|3
Mahonia repens|Creeping Oregon Grape|s|0.3|2|4|5|||e|3
Mahonia swaseyi|Texas Mahonia|s|2.5||4|5|||e|3
Mahonia trifoliolata|Threeleaf Barberry|s|2||4|5|||e|4
Mahonia x media||s|2|3|2|4|7|8|e|3
Maianthemum canadense|Canada Beadruby|h|0.1|1|5|6||||1
Maianthemum dilatatum|Wild Lily Of The Valley|h|0.2|0.5|3|4||||2
Malpighia emarginata|Acerola|s|4|4|||||e|4
Malpighia glabra|Escobillo|s|6|6|||||e|4
Malus angustifolia|Southern Crab|u|7||4|5|||d|2
Malus baccata|Chinese Crab|c|15|15|4|5|10|10|d|2
Malus baccata mandschurica|Manchurian Apple|u|7||4|5|9|9|d|4
Malus bracteata||u|7||4|5|||d|2
Malus brevipes||u|3||4|5|||d|2
Malus coronaria|Garland Crab|u|7|7|5|6|10|11|d|3
Malus domestica|Apple|u|9||4|6|||d|5
Malus florentina|Hawthorn-leaf crab apple|u|8|6|6|6|10|11|d|2
Malus floribunda|Japanese Crab|c|10|10|4|5|||d|3
Malus fusca|Oregon Crab|c|12||5|5|||d|3
Malus glabrata||u|5||4|5|||d|2
Malus glaucescens||u|5||5|5|||d|2
Malus halliana|Hall crab apple|u|4||5|5|9|10|d|2
Malus halliana spontanea||u|4||5|5|||d|2
Malus hupehensis|Chinese Crab|u|7|7|4|5|10|10|d|2
Malus ioensis|Prairie Crab|u|5|5|5|6|10|10|d|2
Malus ioensis palmeri|Prairie Crab|u|5||5|6|||d|2
Malus kansuensis||u|5||5|5|10|11|d|2
Malus lancifolia||u|6||5|5|||d|2
Malus praecox||u|||||||d|2
Malus prattii|Pratt apple|c|10|10|5|5|10|10|d|2
Malus prunifolia|Chinese Apple|u|8|8|4|5|10|10|d|4
Malus prunifolia rinkii|Chinese Apple|u|8|8|4|5|10|10|d|3
Malus pumila|Paradise Apple|u|7||4|4|||d|4
Malus pumila nervosa|Crab Apple|u|5|8|4|4|||d|3
Malus pumila paradisiaca|Paradise Apple|u|5||4|4|||d|3
Malus sargentii|Sargent's apple|s|4|5|5|5|10|10|d|2
Malus sieversii|Crabapple|u|8||5|5|9|10|d|3
Malus sikkimensis||u|7||5|5|9|10|d|2
Malus spectabilis|Chinese Flowering Apple|u|9|9|4|5|9|10|d|3
Malus sylvestris|Crab Apple|c|10||5|5|9|10|d|3
Malus toringo|Toringo crab|u|3|3|4|4|||d|2
Malus toringoides|Cutleaf crab apple|u|8|10|5|5|9|10|d|2
Malus transitoria||u|8|10|5|5|10|10|d|2
Malus trilobata||c|15|7|6|6|||d|2
Malus tschonoskii|Pillar apple|c|12|7|5|5|||d|3
Malus x adstringens||u|||5|5|||d|2
Malus x astracanica||u|5||||||d|2
Malus x micromalus|Kaido Crab Apple|s|4|3|||||d|2
Malus x robusta||c|12|10|5|6|||d|2
Malus x soulardii||s|5||||||d|2
Malus yunnanensis|Crabapple|c|10|6|5|5|9|10|d|2
Malva alcea|Vervain mallow|h|1.2|0.8|7|10|8|10||5
Malva excisa||h|1.2||7|10|8|10||4
Malva meluca||h|1.2|||||||2
Malva mohileviensis||h|1.2|||||||3
Malva moschata|Musk Mallow|h|0.8|0.6|7|8|8|9||5
Malva neglecta|Common mallow|h|0.5||6|9|7|10||5
Malva nicaeensis|Bull Mallow|h|0.5||6|9|7|10||3
Malva parviflora|Cheeseweed|h|0.5|||||||5
Malva pusilla|Dwarf Mallow|h|0.3||6|9|8|10||4
Malva sylvestris|Mallow|h|0.5||6|9|7|10||3
Malva verticillata|Curly mallow|h|1.5||7|9|8|10||5
Malvastrum lateritium||h|0.7|1|7|9|||e|2
Mammea americana|Mammee Apple|c|18|16|||||e|4
Mandragora officinarum|Mandrake|h|0.1|0.3|3|4|7|8||1
Mangifera indica|Mango|c|25|25|||||e|5
Mangifera kemanga|Kemang|c|30|30|||||d|4
Mangifera rubropetala|Red petaled mango|c|16|16|||||e|4
Manicaria saccifera|Ubussu|c|10|10|||||e|2
Manihot caerulescens|Manicoba|s|3.5|3|||||e|
Manihot carthaginensis glaziovii|Ceara Rubber Tree|u|6|4|||||d|2
Manihot dichotoma|Jequie manicoba|u|5|3.5|||||e|
Manihot esculenta|Cassava|s|3|3|||||d|5
Manihot heptaphylla|Manicoba de Sao Francisco|u|6|3|||||e|
Manilkara bidentata|Balata|c|30|25|||||e|2
Manilkara discolor|Red milkwood|c|20|20|||||e|4
Manilkara huberi|Cow Tree|c|40|30|||||e|3
Manilkara zapota|Sapodilla|c|25|25|||||e|5
Mansonia altissima|Mansonia|c|35|30|||||e|
Marah fabaceus|Bigroot|l|6||7|9||||1
Marah macrocarpus|Chilicothe|l|5||7|9||||
Maranta arundinacea|Arrowroot|h|1|1|||||e|4
Margyricarpus pinnatus|Pearl Berry|s|0.3|1|7|8|8|9|e|2
Marrubium vulgare|White Horehound|h|0.5|0.5|6|11||||1
Marsdenia roylei||l||||||||
Marsdenia tenacissima|Rajmahal Hemp|l|10|||||||
Marsilea drummondii|Common Nardoo|h|0.3|||||||1
Marsilea mutica|Nardoo|h|0.9|||||||1
Marsilea quadrifolia|Water Clover|h|0.2|||||||1
Marsippospermum grandiflorum||h|0.3|||||||
Matricaria matricarioides|Pineapple Weed|h|0.3||6|7||||1
Matricaria recutita|German Camomile|h|0.5|0.3|6|7||||1
Matteuccia orientalis||h|0.6|0.6||||||1
Matteuccia pensylvanica|Ostrich Fern|h|0.6|||||||2
Matteuccia struthiopteris|Ostrich Fern|h|1|0.5||||||2
Matthiola incana|Stock|h|0.6|0.3|5|7|8|8||2
Mauritia flexuosa|Buriti Palm|c|25|10|||||e|4
Maytenus boaria|Mayten Tree|c|10|8|5|5|||e|1
Maytenus obtusifolia|Blunt folia Maytenus|c|25|20|||||e|2
Mazus miquelii|Miquel's mazus|h|0.2||4|8||||1
Mazus pumilus|Japanese mazus|h|0.2||5|10||||1
Mazus stachydifolius|Dan Dao Zi Cai|h|0.4|||||||1
Meconopsis aculeata||h|0.6||7|8||||1
Meconopsis grandis|Blue Poppy|h|1|1|6|6|8|8||1
Meconopsis napaulensis|Himalayan Poppy|h|2|1|6|6||||1
Medeola virginiana|Indian Cucumber Root|h|0.3||5|6||||4
Medicago arborea|Moon Trefoil|s|2|2|5|10|||e|2
Medicago lupulina|Black Medick|h|0.5||4|8|7|9||2
Medicago polymorpha|Bur medic|h|0.6||5|8|7|9||3
Medicago sativa|Alfalfa|h|1||6|7|7|9||4
Meehania urticifolia||h|0.3|1|7|8||||1
Megacarpaea delavayi||h|0.8|||||||1
Megacarpaea gigantea||h|1.8||4|5||||3
Megacarpaea megalocarpa||h|0.3||5|5||||3
Megacarpaea polyandra||h|1.8|1|5|6||||2
Megacodon stylophorus||h|2||7|8||||2
Melaleuca alternifolia|Tea Tree|s|6|4|6|6|||e|
Melaleuca bracteata|River teatree|s|6||||||e|
Melaleuca hypericifolia|Tea Tree|s|3|3|6|8|||e|
Melaleuca leucadendra|Paperbark|c|30|20|||||e|2
Melaleuca linariifolia|Flax-Leaved Paper-Bark|s|10|4|6|6|||e|
Melaleuca thymifolia|Thymeleaf melaleuca|s|1||8|8|||e|
Melaleuca uncinata|Broom honeymyrtle|s|2||||||e|
Melanocalyx uniflora|Arctic Bellflower|h|0.1|||||||1
Melanthium virginicum|Bunchflower|h|1.7||7|8||||
Melastoma dodecandrum||s|0.3||6|7|||e|
Melia azederach|Bead Tree|u|9|9|6|6|10|11|d|3
Melianthus major|Honey Flower|s|3|3|7|8|||e|3
Melianthus minor|Honey Flower|s|2||7|8|||e|3
Melichrus procumbens|Jam Tarts|s|1.5||||||e|1
Melichrus urceolatus||s|0.9||4|5|||e|1
Melicoccus bijugatus|Mamoncillo|c|18|18|||||e|4
Melicope ternata||u|6||9|10|||e|1
Melicytus ramiflorus|Whitey Wood|u|9|9|6|6|||d|1
Melilotus albus|White Sweetclover|h|1.2||7|8||||2
Melilotus altissimus|Tall Melilot|h|1.2||6|8||||2
Melilotus elegans|Elegant sweetclover|h|1.5|||||||1
Melilotus indicus|Indian Sweetclover|h|0.7|0.6|6|10||||2
Melilotus officinalis|Melilot|h|1.2|0.7|7|9||||2
Melilotus suaveolens|Sweetclover|h|1|||||||1
Melilotus wolgicus|Sweetclover|h|1.2|||||||1
Melissa officinalis|Lemon Balm|h|0.7|0.4|6|10||||3
Melittis melissophyllum|Bastard Balm|h|0.3|0.3|5|7||||1
Melocanna baccifera|Berry Bamboo. Mali bamboo|s|15|4|||||e|3
Menispermum canadense|Canada Moonseed|l|3.6||6|7|||d|
Menispermum davuricum||l|3.6||6|7|||d|
Mentha aquatica|Water Mint|h|1|1|7|10||||3
Mentha arvensis|Corn Mint|h|0.5|1|5|10||||3
Mentha arvensis piperascens|Japanese Mint|h|0.5|1|5|10||||3
Mentha arvensis villosa|American Wild Mint|h|0.6|1||||||3
Mentha asiatica|Asian Mint|h|1|1||||||3
Mentha australis||h|0.5|||||||
Mentha cervina|Hart's Pennyroyal|h|0.3|||||||3
Mentha cunninghamia||h||||||||
Mentha diemenica||h|0.1|0.5||||||2
Mentha longifolia|Horsemint|h|1|1|8|9||||2
Mentha pulegium|Pennyroyal|h|0.4|0.6|8|10||||3
Mentha requienii|Corsican Mint|h|0.1|0.5|7|8||||3
Mentha satureioides|Native Pennyroyal|h|0.3|1|5|6||||2
Mentha species|Mint|h||||||||2
Mentha spicata|Spearmint|h|0.6|1|8|9||||4
Mentha suaveolens|Round-Leaved Mint|h|1|0.8||||||2
Mentha x gracilis|Ginger Mint|h|0.5|0.6||||||3
Mentha x piperita citrata|Eau De Cologne Mint|h|0.3|1|8|10||||2
Mentha x piperita officinalis|White Peppermint|h|0.5|1|8|10||||3
Mentha x piperita vulgaris|Black Peppermint|h|0.5|1|8|10||||4
Mentha x smithiana|Red Raripila Mint|h|1|1.5|8|9||||3
Mentha x villosa alopecuroides|Apple Mint|h|0.6|1|8|9||||4
Mentzelia albicaulis|Whitestem Blazing Star|h|0.3|||||||2
Mentzelia multiflora|Manyflowered Mentzelia|h|||7|8||||2
Mentzelia pumila|Dwarf Mentzelia|h||||||||2
Menyanthes trifoliata|Bogbean|h|0.3|1|5|7||||2
Menziesia ferruginea|False Huckleberry|s|1.8||5|6|||d|2
Mercurialis annua|Annual Mercury|h|0.5||7|10||||1
Mercurialis leiocarpa||h|0.1|||||||
Mercurialis perennis|Dog's Mercury|h|0.3|1|2|4||||
Mertensia bella|Beautiful bluebells|h|0.6|||||||1
Mertensia ciliata|Mountain Bell|h|0.8|0.3|5|7||||1
Mertensia longiflora|Small bluebells|h|0.4|||||||1
Mertensia maritima|Oyster Plant|h|0.2|0.2|6|8||||3
Mertensia oblongifolia|Oblongleaf bluebells|h|0.3|||||||1
Mertensia paniculata|Tall bluebells|h|0.8|0.6|7|7||||1
Mesembryanthemum crystallinum|Ice Plant|h|0.1|0.5|7|9||||3
Mesembryanthemum nodiflorum|Slender-leaved Iceplant|h|0.2|||||||1
Mespilus germanica|Medlar|u|6|6|5|6|11|11|d|4
Mesua ferrea|Surli nut|c|18|18|||||e|3
Metaplexis japonica|Rough potato|l|8||7|9|||d|2
Metasequoia glyptostroboides|Dawn Redwood|c|15|4|2|3|||d|
Metrosideros excelsa|Pohutukawa|u|7|15|7|8|||e|1
Metrosideros robusta|Northern Rata|u|6|15|8|8|||e|1
Metrosideros umbellata|Southern Rata|c|15||7|8|||e|
Metroxylon amicarum|Caroline Ivory Nut Palm|c|25|15|||||e|3
Metroxylon sagu|Sago Palm|c|25|10|||||e|4
Meum athamanticum|Spignel|h|0.5|0.2|6|7||||2
Mezilaurus itauba|Itauba|c|30|25|||||e|2
Michelia figo|Banana Shrub|s|5|4|4|7|||e|1
Microberlinia bisulcata|Zingana|c|35|30|||||e|
Microberlinia brazzavillensis|Zingana|c|35|30|||||e|
Microcachrys tetragona||s|0.2|2|||||e|2
Microcycas calocoma|Palma corcho|h|10|4|||||e|
Microlaena stipoides|Weeping rice grass|h|0.6|0.2||||||3
Micromeria biflora|Lemon Scented Thyme|h|0.2||6|8||||2
Micromeria chamissonis|Yerba Buena|h|0.1|0.3|4|5||||2
Micromeria juliana|Savory|s|0.3|0.3|6|8|||d|1
Microseris nutans|Yam Daisy|h|0.3|||||||1
Microseris procera|Yam Daisy|h|0.3|||||||2
Microseris scapigera|Yam Daisy|h|0.3|||||||4
Microtis unifolia|Onion-Leaf Orchis|h|0.5||10|1||||1
Milicia excelsa|African Teak|c|50|35|||||d|2
Milicia regia|Oroko|c|30|25|||||d|2
Milium effusum|Wood Millet|h|1|0.5|5|7|7|8|e|2
Millettia dielsiana||s|5||7|9|9|11|d|1
Millettia laurentii|Wenge|c|25|20|||||d|
Millettia reticulata|Ji Xue Teng|l|5||6|8|||d|
Millettia stuhlmannii|Panga-panga|c|15|12|||||d|
Mimosa pudica|Morivivir|g|0.5|0.5|||||e|2
Mimosa scabrella|abaracaatinga|c|10|12|||||d|
Mimulus geyeri|Monkey Flower|h|0.6||7|8||||2
Mimulus guttatus|Yellow Monkey Flower|h|0.6|0.6|7|9||||2
Mimulus lewisii|Great Purple Monkey Flower|h|0.6|0.5|7|8||||2
Mimulus luteus|Monkey Musk|h|0.3|0.3|7|8||||2
Mimulus moschatus|Musk Monkey Flower|h|0.3|0.6|7|8||||1
Mimusops elengi|Spanish Cherry|c|15|16|||||e|3
Minquartia guianensis|Wanania|c|20|15|||||e|
Mirabilis expansa|Mauka|h|1|||||||3
Mirabilis jalapa|Marvel Of Peru|h|0.6|0.5|7|10||||2
Mirabilis multiflora|Four O'clock Plant|h|1||7|8||||1
Mirabilis nyctaginea|Wild Four O'clock Plant|h|1||7|8||||
Miscanthus floridulus|Pacific Island silvergrass|h|2.5||7|8||||2
Miscanthus sacchariflorus|Amur Silver Grass|h|3|2|8|10||||
Miscanthus sinensis|Eulalia|h|4|1|8|9||||1
Miscanthus x giganteus|Giant Miscanthus|h|4|0.6||||||
Misodendrum brachystachyum||s|0.2|||||||
Misodendrum linearifolium||s|0.3|||||||
Misodendrum punctulatum||s|0.3|||||||
Misodendrum quadriflorum||s|0.2|||||||
Mitchella repens|Partridge Berry|s|0.1|0.5|6|7|||e|3
Mitchella undulata||h|0.1|0.5|6|7|||e|1
Mitella diphylla|Mitrewort|h|0.4||5|6|||e|
Mollugo verticillata|Indian Chickweed|h|0.2||8|9||||1
Monarda citriodora|Lemon Bergamot|h|0.6||7|8||||2
Monarda clinopodia|White Basil-Balm|h|1.3|||||||1
Monarda didyma|Bergamot|h|0.9|0.5|6|9||||3
Monarda fistulosa|Wild Bergamot|h|1.5|0.5|7|7||||3
Monarda menthifolia|Mint-Leaved Bergamot|h|0.8||7|8||||1
Monarda pectinata|Plains Lemon Monarda|h|1|||||||1
Monarda punctata|Horse Mint|h|0.8|0.4|7|9||||1
Monardella lanceolata|Mustang Mountain Balm|h|0.5|||||||1
Monardella odoratissima|Mountain Pennyroyal|h|0.6|||||||1
Monardella odoratissima parvifolia||h|0.6|||||||
Monardella villosa|Coyote Mint|h|0.3|||||||1
Mondia whitei|Mondia|l|8|2|||||e|3
Moneses uniflora|Single Delight|h|0.1|0.3|6|8|||e|1
Monizia edulis|Carrot Tree|h|1.2||5|5||||2
Monolepis nuttalliana|Poverty Weed|h|0.3||6|10|8|10||3
Monotoca elliptica||s|6|||||||
Monotoca scoparia||s|0.3|||||||
Monotropa uniflora|Indian Pipe|h|0.2||7|9||||2
Monstera deliciosa|Ceriman|l|20|6|||||e|4
Montia fontana|Water Blinks|h|0.5||5|10||||2
Moraea fugax||t|0.5||8|9||||3
Morina coulteriana||h|1|||||||
Morina longifolia|Whorlflower|h|0.6|0.3|6|7|||e|
Morinda citrifolia|Noni|u|6|6|||||e|3
Moringa oleifera|Horseradish Tree|u|8|8|||||d|4
Moringa peregrina|Moringa|u|8|6|||||d|2
Moringa stenopetala|African horseradish tree|u|9|9|||||d|4
Morus alba|White Mulberry|c|18|10|5|5|7|8|d|4
Morus alba multicaulis|White Mulberry|c|18||5|5|7|8|d|4
Morus australis|Korean Mulberry|u|7.5||5|6|7|9|d|2
Morus bombycis|Kuwa|u|8|6|||||d|2
Morus cathayana|Hua Sang|c|15||5|6|8|9|d|2
Morus macroura|Himalayan Mulberry|c|10||4|5|7|8|d|2
Morus mesozygia|African mulberry|c|30|30|||||d|2
Morus microphylla|Texas Mulberry|u|6||5|5|7|7|d|2
Morus mongolica|Mongolian Mulberry|u|7.5||4|5|7|8|d|2
Morus nigra|Black Mulberry|c|10|15|5|6|8|9|d|5
Morus rubra|Red Mulberry|c|15||5|5|7|8|d|3
Morus serrata|Himalayan Mulberry|c|20||6|7|7|8|d|2
Morus species|Mulberry|c|10||||||d|4
Mosla chinensis||h|0.4||7|9||||
Mosla dianthera||h|0.3||6|9||||1
Mosla scabra||h|0.6|||||||1
Muehlenbeckia adpressa||l|2.5||||||e|2
Muehlenbeckia astonii||s|1.8||||||e|2
Muehlenbeckia australis||l|10||||||e|2
Muehlenbeckia axillaris|Sprawling wirevine|l|0.3|1|7|7|||d|3
Muehlenbeckia chilensis||l|||||||e|2
Muehlenbeckia complexa|Maidenhair Vine|l|5|1|8|9|9|10|d|3
Muhlenbergia pungens|Praire Dropseed|h|0.4|||||||
Muhlenbergia rigens|Deergrass|h|0.8|||||||2
Muntingia calabura|Calabura|u|9|12|||||e|3
Murraya koenigii|Curry tree|u|4|3|||||e|3
Musa acuminata|Dwarf Banana|h|3|||||||5
Musa balbisiana|Plantain|h|5|3|||||e|4
Musa basjoo|Japanese Banana|h|3|2|||||e|2
Musa textilis|Abaca|h|3|3|||||e|
Musa x paradisiaca|Plantain Banana|h|8|4|||||e|5
Musanga cecropioides|Corkwood|c|20|5|||||e|3
Muscari botryoides|Italian Grape Hyacinth|t|0.3|0.1|5|5||||1
Muscari comosum|Tassel Hyacinth|t|0.5|0.1|5|7||||3
Muscari neglectum|Grape Hyacinth|t|0.3|0.1|4|5||||2
Musineon divaricatum|Wild Parsley|h|0.3|||||||2
Myagrum perfoliatum|Muskweed|h|0.8|||||||2
Mycelis muralis|Wall Lettuce|h|1||7|9||||2
Myoporum debile|Winter Apple|s|1|1|7|9|8|10|e|1
Myoporum deserti|Turkey Bush|s|3||||||e|1
Myoporum ellipticum||h||||||||
Myoporum insulare|Boobyalla|s|3||||||e|1
Myoporum laetum|Ngaio|s|6|3|5|6|||e|1
Myoporum montanum|Water Bush|s|2||||||e|1
Myoporum platycarpum|Sugarwood|s|8|8|||||e|1
Myoporum tetrandrum|Boobialla|s|5||||||e|1
Myosotis alpestris|Alpine Forget-Me-Not|h|0.2|0.3|7|9||||
Myosotis scorpioides|Water Forget-Me-Not|h|0.3|0.6|5|9|||e|
Myosoton aquaticum|Water Chickweed|h|0.6||7|8||||1
Myrcianthes pungens|Guabiyu|c|15|15|||||d|4
Myrciaria vexator|Blue Grape|c|10|8|||||e|4
Myriactis nepalensis||h|0.5|||||||1
Myrianthus arboreus|Giant yellow mulberry|c|15|10|||||e|4
Myrica californica|Californian Bayberry|s|4||5|5|9|10|e|3
Myrica cerifera|Wax Myrtle - Bayberry Wild Cinnamon|s|9|3|4|6|10|10|e|3
Myrica faya|Faya Bayberry|s|10|||||||2
Myrica gale|Bog Myrtle|s|2|1|3|5|8|9|d|2
Myrica heterophylla|Bayberry|s|3||5|5|9|9|e|3
Myrica nagi|Box Myrtle|c|12||||||e|2
Myrica pensylvanica|Northern Bayberry|s|3|3|4|5|10|10|d|3
Myrica rubra|Chinese Bayberry|s|15||||||e|2
Myricaria elegans||s|3.5||||||d|
Myricaria germanica||s|2||7|8|||d|
Myricaria squamosa||s|||||||d|
Myriophyllum sibiricum|Siberian|h|1|||||||1
Myriophyllum spicatum|Water Milfoil|h|||6|7||||1
Myriophyllum verticillatum|Myriad Leaf|h|1||7|8||||1
Myrocarpus frondosus|Balsamo|c|25|20|||||d|
Myrrhis odorata|Sweet Cicely|h|1|1|5|6|7|8||4
Myrsine africana|Cape Myrtle|s|0.8|0.8|5|5|||e|1
Myrsine semiserrata||s|4||5|5|10|12|e|1
Myrteola nummularia|Cranberry-myrtle|s|0.1|0.5|5|6|11|12|e|4
Myrtus communis|Myrtle|s|4.5|3|7|8|10|10|e|3
Nabalus albus|White Lettuce|h|1.5||7|8||||
Nabalus serpentarius|Lion's Foot|h|1.5|||||||
Nageia nagi|Nagi|c|25||3|5|||e|1
Nageia wallichiana|Nageia|c|20|20|||||e|
Najas flexilis|Nodding waternymph|h|0.3||8|9||||2
Najas graminea|Ricefield waternymph|h|0.2||7|9||||1
Najas marina|Spiny Naiad|h|0.5||9|11||||1
Nandina domestica|Sacred Bamboo|s|2.5|2|6|7|||e|1
Nannorrhops ritchiana|Mazari Palm|u|5|3|||||e|1
Narcissus jonquilla|Jonquil|t|0.3|0.1|4|4||||1
Narcissus poeticus|Poet's Narcissus|t|0.3|0.1|4|6||||
Narcissus pseudonarcissus|Wild Daffodil|t|0.5|0.1|3|4||||
Narcissus tazetta|Bunchflower Daffodil|t|0.5|0.1|1|2||||
Nardostachys grandiflora|Spikenard|h|0.3|0.3|8|9||||1
Nasturtium microphyllum|Watercress|h|0.5|1||||||3
Nasturtium officinale|Watercress|h|0.5|1|5|10|7|10||4
Nasturtium x sterile|Brown Watercress|h|0.5|1|5|10||||4
Nauclea latifolia|African Peach|c|10|10|||||d|3
Navarretia squarrosa|Skunk Weed|h|0.3||8|8|9|9||1
Neillia thyrsiflora||s|3||7|7|9|10|d|2
Nelumbo lutea|American Water Lotus|h|1.8|1|7|7||||4
Nelumbo nucifera|Sacred Water Lotus|h|1|1|7|8||||4
Nemopanthus mucronatus|Mountain Holly|s|3||||||d|1
Neobalanocarpus heimii|Chengal|c|40|28||||||
Neolamarckia cadamba|Amboina|c|45|30|||||e|1
Neolitsea sericea||u|6|6|9|10|||e|1
Neomyrtus pedunculata||s|6|||||||1
Nepeta cataria|Catmint|h|1|0.6|7|11||||3
Nepeta raphanorrhiza||h|0.5|||||||2
Nepeta tenuifolia|Jing Jie|h|0.3|||||||
Nepeta tenuifolia japonica||h|0.3|||||||2
Nephelium lappaceum|Rambutan|c|20|20|||||e|5
Nephelium ramboutan-ake|Pulasan|c|15|15|||||e|4
Nerium oleander|Oleander|s|4|4|6|10|||e|
Nertera balfouriana||h|0.1|0.3||||||1
Nertera ciliata||h|0.1|0.2||||||1
Nertera cunninghamii||h|0.1|0.2||||||1
Nertera granadensis|Bead Plant|h||||||||1
Newtonia buchananii|East African Newtonia|c|25|20|||||d|
Nicandra physaloides|Shoo Fly|h|1.2||7|9||||1
Nicotiana alata|Tobacco|h|0.6|0.3|7|9||||
Nicotiana glauca|Tree Tobacco|s|3|3|8|10|||e|1
Nicotiana rustica|Wild Tobacco|h|1.5||7|9||||
Nicotiana tabacum|Tobacco|h|1.2||7|9||||2
Nigella arvensis|Wild Fennel|h|0.3||6|9|8|10||2
Nigella damascena|Love-In-A-Mist|h|0.6|0.2|7|10|8|10||3
Nigella orientalis|Yellow Fennel Flower|h|0.3||6|9||||2
Nigella sativa|Black Cumin|h|0.4|0.2|7|7|9|9||3
Nitraria schoberi||s|2|||||||2
Nopalea cochenillifera|Cochineal plant.|s|5|5|||||e|2
Nothofagus betuloides||c|20|6|5|5|||e|
Nothofagus cunninghamii|Myrtle Beech|c|55||||||e|
Nothofagus fusca|Red Beech|c|35||||||e|
Nothofagus menziesii|Silver Beech|c|20|12|||||e|
Nothofagus obliqua|Roblé|c|20|15|||||d|
Nothofagus procera|Rauli|c|20|15|5|5|||d|
Nothofagus pumilio|Lenga|c|40||||||d|1
Nothofagus solanderi|Black Beech|c|30||||||e|
Nothofagus solanderi cliffortioides|Mountain Beech|c|30||||||e|
Nothoscordum gracile|Slender false garlic|t|0.5||5|6||||2
Nuphar advena|Common Spatterdock|h|||7|8||||3
Nuphar japonicum||h||||||||3
Nuphar lutea|Yellow Water Lily|h|||6|8|8|9||3
Nuphar polysepala|Spatterdock|h|1.8||7|8||||3
Nuphar pumila|Yellow pond-lily|h|||7|8||||3
Nymphaea alba|White Water Lily|h|||7|8|8|10||3
Nymphaea candida||h|||7|8|8|10||2
Nymphaea odorata|Fragrant Water Lily|h|||7|8|8|10||3
Nymphaea tetragona|Pygmy Water Lily|h|||7|8|8|10||2
Nymphaea tuberosa|Tuberous Water Lily|h|||7|9|8|10||3
Nymphoides peltata|Water Fringe|h|||7|9|8|10||2
Nypa fruticans|Nipa Palm|s|5|5|||||e|3
Nyssa aquatica|Water Tupelo|c|30||4|5|10|10|d|2
Nyssa ogeche|Ogeechee Lime|c|15||3|5|8|10|d|2
Nyssa sylvatica|Black Tupelo|c|15|12|6|6|10|10|d|2
Ochlandra spp.|Elephant grass|s|6|3||||||
Ochroma pyramidale|Balsa Wood|c|30|30|||||e|
Ocimum basilicum|Sweet Basil|h|0.5|0.3|8|9|9|9||4
Ocimum minimum|Bush Basil|h|0.3||8|9|9|9||4
Ocimum tenuiflorum|Sacred Basil|h|1|0.5||||||4
Ocotea cymosa|Varongy|c|20|20||||||2
Ocotea kenyensis|Transvaal stinkwood|c|20|18|||||e|
Ocotea porosa|Brazilian-walnut|c|18|16|||||d|
Octomeles sumatrana|Ilimo Tree|c|50|30|||||e|2
Oemleria cerasiformis|Oso Berry|s|2.5|4|3|4|||d|2
Oenanthe aquatica|Water Dropwort|h|1.5||6|9||||
Oenanthe javanica|Water Dropwort|h|1||6|8|8|10||3
Oenanthe peucidanifolia||h|1||6|8||||1
Oenanthe pimpinelloides|Meadow Parsley|h|1||6|8||||1
Oenanthe sarmentosa|Water Dropwort|h|1||6|8||||3
Oenocarpus bataua|Pataua Palm. Bataua|c|20|12|||||e|3
Oenocarpus distichus|Pataua|u|8|4|||||e|3
Oenothera albicaulis|Whitest Evening Primrose|h|0.3||6|6||||2
Oenothera biennis|Evening Primrose|h|1.2||6|9|8|10||3
Oenothera brevipes|Golden Suncup|h|0.3|||||||3
Oenothera elata hookeri|Hooker's Evening Primrose|h|0.8||7|10|8|10||2
Oenothera glazioviana|Large-Flower Evening Primrose|h|1.5||7|10||||2
Oenothera lamarckiana||h|1||7|8||||1
Oenothera lavandulifolia|Lavender Sundrops|h|0.2|||||||1
Oenothera odorata||h|0.9|0.3|6|7||||1
Okoubaka aubrevillei|Okoubaka tree|c|23|20|||||d|
Oldenlandia diffusa|Snake-Needle Grass|h|0.3|0.3|8|9||||
Olea europaea|Olive|c|10|8|8|9|||e|4
Olearia avicenniifolia|Akeake|s|3|5|8|9|||e|
Olearia ilicifolia||s|3|3|6|6|||e|
Olearia macrodonta||s|6|5|7|7|||e|
Olearia paniculata||s|6||9|10|||e|
Olearia solandri||s|4||8|10|||e|
Olearia traversii||s|10||6|6|||e|
Olearia virgata||s|3.5|3.5|6|6|||e|
Olearia x haastii||s|2.5|2.5|7|8|||e|
Olneya tesota|Desert ironwood|u|9|||||||2
Ongokea gore|Boleko Nut|c|30|20|||||e|2
Onobrychis viciifolia|Sainfoin|h|1||6|8||||1
Onoclea sensibilis|Sensitive Fern|h|0.5|0.5|||||d|2
Ononis repens|Rest Harrow|h|0.6|1|6|9||||2
Ononis spinosa|Spiny Rest Harrow|h|0.6||5|8||||2
Onopordum acanthium|Scotch Thistle|h|1.5|1|7|9||||2
Onopordum illyricum|Cotton Thistle|h|1.3||7|9||||1
Onopordum macracanthum|Cotton thistle|h|1|||||||2
Onosma bracteatum||h|0.4|||||||
Onosma echioides|Onosma|h|0.3||6|8||||
Onosma frutescens||h|0.3||6|8||||
Onosma hispidum||h|0.4|||||||1
Ophioglossum reticulatum|Adder's tongue fern|h|0.2|0.1|||||d|4
Ophioglossum vulgatum|Adder's Tongue|h|0.3|||||||1
Ophiopogon japonicus|Snake's Beard|h|0.3|1|8|8|||e|2
Ophrys apifera|Bee Orchid|h|0.5||4|7||||2
Ophrys araneola||h|0.5||4|6||||2
Ophrys bertolonii||h|0.4||5|5||||2
Ophrys bombyliflora||h|0.3||5|6||||2
Ophrys fusca|Brown Bee Orchid|h|0.4||5|6||||2
Ophrys holoserica|Late Spider Orchid|h|0.6||5|6||||2
Ophrys insectifera|Fly Orchid|h|0.5||5|6||||2
Ophrys iricolor||h|0.3||3|5||||2
Ophrys lutea|Yellow Bee Orchid|h|0.3||3|5||||2
Ophrys scolopax|Woodcock Orchid|h|0.5||4|5||||2
Ophrys sphegodes|Early Spider Orchid|h|0.5||4|5||||2
Ophrys tenthredinifera|Sawfly Orchid|h|0.5||5|6||||2
Ophrys vernixia||h|0.3||5|6||||2
Oplopanax horridus|Devil's Club|s|2|2|6|8|||d|2
Oplopanax japonicus||s|3||6|6|||d|2
Opopanax chironium|Opopanax|h|1.8||6|7||||
Opuntia compressa|Eastern Prickly Pear|h|0.2|1|7|8|||e|3
Opuntia dillenii|Dillen prickly pear|h|1|1|||||e|3
Opuntia engelmannii|Engelmann’s Prickly Pear|s|2.5|||||||3
Opuntia erinacea|Mojave Prickly Pear|h|0.5|2|7|8|||e|2
Opuntia ficus-indica|Prickly Pear|h|5|5|6|9|||e|3
Opuntia fragilis|Prickly Pear|h|0.1|0.3|6|9|||e|2
Opuntia howeyi||h|||||||e|2
Opuntia humifusa|Eastern Prickly Pear|s|0.2|||||||3
Opuntia imbricata|Tree Chola|h|3||||||e|2
Opuntia littoralis|Western Prickly Pear|h|0.6|1.2|||||e|2
Opuntia macrorhiza|Twist-Spine Prickly Pear|h|0.1|0.8|||||e|2
Opuntia microdasys|Bunny Ears|h|0.6|0.6|7|8|||e|2
Opuntia phaeacantha|Bastard Fig|h|0.5||||||e|2
Opuntia polyacantha|Plains Prickly Pear|h|0.2|1|||||e|3
Opuntia ramosissima|Branched Pencil Cholla|h|0.6||||||e|3
Opuntia robusta|Wheel Cactus|s|2|||||||4
Opuntia tomentosa|Velvet prickly pear|h|4.5|4.5|||||e|3
Orchis coriophora|Bug Orchis|t|0.3||4|6||||2
Orchis italica||t|0.3||4|5||||2
Orchis laxiflora|Marsh Orchis|t|0.8||5|6||||2
Orchis mascula|Early Purple Orchis|t|0.6||4|6||||2
Orchis militaris|Military Orchis|t|0.6||5|6||||2
Orchis morio|Green-Winged Orchid|t|0.3||5|6||||2
Orchis ustulata|Dark-Winged Orchis|t|0.2||5|6||||2
Oreocnide integrifolia|Wild Rhea|c|12|12|||||e|
Oreomyrrhis hookeri||h|0.1|||||||1
Origanum compactum||h|0.3|||||||1
Origanum dictamnus|Dittany Of Crete|h|0.2|0.4|6|8||||2
Origanum glandulosum||h||||||||1
Origanum isthmicum||h||||||||1
Origanum majorana|Sweet Marjoram|h|0.6|0.6|6|9||||3
Origanum onites|Pot Marjoram|h|0.3|0.6|7|9||||3
Origanum syriacum|Bible Hyssop|h|1||5|7||||2
Origanum virens||h|1|||||||1
Origanum vulgare|Oregano|h|0.6|0.8|7|9||||4
Origanum vulgare hirtum|Greek Oregano|h|0.6|0.6|7|9||||4
Origanum x hybridum|Showy marjoram or ornamental oregano|h|0.3||8|10||||1
Origanum x majoricum|Hardy Marjoram|h|0.6|0.5|6|9||||2
Orixa japonica||s|3||4|5|||d|2
Ornithogalum narbonense|Star Of Bethlehem|t|0.4|0.2|4|6||||1
Ornithogalum pyrenaicum|Bath Asparagus|t|0.6|0.2|6|7||||2
Ornithogalum umbellatum|Star Of Bethlehem|t|0.3|0.2|4|5||||3
Ornithopus sativus|Serradella|h|0.7|||||||
Orobanche ammophyla|Lie Dang|h|0.4|||||||2
Orobanche californica|California Broomrape|h|0.1|||||||2
Orobanche cernua|Nodding broomrape|h|0.3|||||||1
Orobanche crenata|Bean Broomrape|h|1.2|||||||
Orobanche fasciculata|Cancer Root|h|1|||||||1
Orobanche grayana||h||||||||1
Orobanche ludoviciana|Broomrape|h|1.5|||||||1
Orobanche minor|Lesser Broomrape|h|0.5|||||||
Orobanche pinorum|Conifer broomrape|h||||||||1
Orobanche tuberosa|Ground Cone|h|0.1|||||||1
Orobanche uniflora|Oneflowered broomrape|h|0.3|||||||1
Orogenia linearifolia|Indian Potato|h|0.2||4|5||||4
Orontium aquaticum|Golden Club|h|0.5||4|5||||3
Orostachys japonica|Rock Pine|h|0.1||9|10||||
Orthilia secunda|Sidebells Wintergreen|h|0.1|0.3|7|8|||e|1
Orthosiphon aristatus|Java Tea|h|1|0.5||||||
Orychophragmus violaceus||h|0.3|0.3||||||1
Oryza hybrids|Perennial Rice|h|2|0.3||||||4
Oryza longistaminata|Perennial wild rice|h|1.5|0.1||||||2
Oryza sativa|Rice|h|1.8|0.3||||||5
Oryzopsis asperifolia|Mountain Rice|h|0.5||4|7||||3
Osbeckia chinensis||h|0.5||7|7||||
Osmanthus americana||c|15||||||e|1
Osmanthus decorus||s|3|0.5|4|4|||e|
Osmanthus delavayi||s|3.5|3.5|4|4|||e|
Osmanthus fragrans|Fragrant Olive|s|6|6|6|8|||e|2
Osmanthus heterophyllus|Holly Olive|s|4|4|9|10|||e|
Osmanthus x burkwoodii|Burkwood osmanthus|s|3|3|4|4|||e|
Osmorhiza aristata||h|0.6||5|7||||3
Osmorhiza chilensis||h|0.8|||||||3
Osmorhiza claytonii|Woolly Sweet-Cicely|h|1|||||||3
Osmorhiza longistylis|Aniseroot|h|1.2||6|7||||3
Osmorhiza obtusa||h|1|||||||3
Osmorhiza occidentalis|Western Sweet-Cicely|h|1|||||||3
Osmunda asiatica||h||||||||
Osmunda cinnamomea|Cinnamon Fern|h|0.6|0.4||||||2
Osmunda claytoniana|Interrupted Fern|h|0.5|0.3||||||2
Osmunda japonica|Zenmai|h|1|||||||2
Osmunda regalis|Royal Fern|h|2|1||||||
Osteomeles obtusifolia||s|||||||e|1
Osteomeles schwerinae||s|2|3|6|6|8|8|e|1
Osteomeles subrotunda||s|2||7|7|8|10|e|1
Ostrya carpinifolia|Hop Hornbeam|c|15|15|9|9|||d|
Ostrya virginiana|Ironwood|c|15|12|9|9|||d|
Oxalis acetosella|Wood Sorrel|h|0.1|0.3|4|5||||3
Oxalis adenophylla|Sauer Klee|h|0.2|||||||
Oxalis articulata|Pink Sorrel|h|0.2|0.1|6|10||||3
Oxalis barrelieri|Barrelier's woodsorrel|h||||||||2
Oxalis bifida||t|0.3||5|7||||2
Oxalis corniculata|Yellow Sorrel|h|0.1|0.3|6|9||||2
Oxalis corymbosa|Lilac Oxalis|h|0.2||7|9||||2
Oxalis deppei|Iron Cross Plant|t|0.3|0.1|6|11||||4
Oxalis enneaphylla|Scurvy Grass|h|0.1|0.1|7|8||||2
Oxalis europaea||h|0.4||6|9||||2
Oxalis exilis|Least Yellow Sorrel|h|0.1|0.3|6|9||||2
Oxalis frutescens|Shrubby woodsorrel|h||||||||2
Oxalis grandis|Great Yellow Woodsorrel|g|0.2|0.2||||||2
Oxalis lasiandra||h|0.3|0.2|7|10||||
Oxalis magellanica||h||||||||2
Oxalis montana|Mountain Wood Sorrel|h|0.1|0.3||||||2
Oxalis oregana|Redwood Sorrel|h|0.2||5|7|||e|3
Oxalis pes-caprae|Bermuda Buttercup|h|0.2|0.3|3|6||||2
Oxalis stricta|Yellow Wood Sorrel|h|0.3||7|10||||2
Oxalis tetraphylla||h|0.1|0.3|5|9||||3
Oxalis triangularis|Oxalis|h|0.2||6|9||||3
Oxalis tuberosa|Oca|h|0.5|0.3|7|8||||5
Oxalis violacea|Violet Wood Sorrel|t|0.3||5|8||||3
Oxandra lanceolata|Black lancewood|c|10|8|||||e|
Oxandra laurifolia|Yaya|c|10|8|||||e|
Oxybasis chenopodioides|Buttered Goosefoot|h|0.3|||||||3
Oxydendrum arboreum|Sorrel Tree|c|10|6|7|8|||d|3
Oxyria digyna|Mountain Sorrel|h|0.5|0.3|6|8||||3
Oxytenanthera abyssynica|Savanah Bamboo|s|12|4|||||e|2
Oxytropis lambertii|Crazy Weed|h|0.3||7|8||||2
Pachira glabra|Saba Nut|c|15|15|||||e|3
Pachira insignis|Malabar Chestnut|c|15|15|||||e|4
Pachycereus hollianus|Baboso|h|4|1|||||e|
Pachyphragma macrophylla||h|0.3|1|3|4|||e|1
Pachyrhizus ahipa|Ahipa|h|0.5|||||||3
Pachyrhizus erosus|Yam Bean|l|6|1.5||||||4
Pachyrhizus tuberosus|Jicama|l|6||7|7||||3
Pachysandra procumbens|Allegheny spurge|g|0.3|0.6||||||
Pachysandra terminalis|Japanese Spurge|s|0.2|0.5|4|5|9|10|e|2
Packera aurea|Golden Groundsel - Life Root|h|0.8|0.5|5|7||||
Packera obovata|Roundleaf ragwort|h|0.6|0.6|||||e|
Paederia foetida|Skunk Vine|l|4|0.3||||||2
Paederia scandens||l|5.5||7|8|||d|1
Paeonia anomala|Anomalous peony|h|0.5|0.5|5|5||||1
Paeonia brownii|Brown's Peony|h|0.5||6|7||||1
Paeonia caucasica||h|0.6||5|5||||
Paeonia delavayi|Tree Peony|s|1.6|3|6|6|||d|1
Paeonia emodi||h|1|1|3|3||||1
Paeonia hybrida||h|0.5|||||||1
Paeonia japonica|Yama-Shakuyaku|h|0.5|0.5|6|7||||1
Paeonia lactiflora|Chinese Peony|h|0.8|0.5|6|6|8|8||1
Paeonia lutea|Tree Peony|s|1.5|3|6|6|||d|1
Paeonia mascula||h|1|1|5|5||||
Paeonia obovata||h|0.5|0.5|5|6||||
Paeonia officinalis|Peony|h|0.6|0.6|5|5||||1
Paeonia ostii|Tree Peony|s|1.5|3|5|5|||d|1
Paeonia potaninii|Tree Peony|s|0.6|1.5|5|5|||d|1
Paeonia suffruticosa|Moutan|s|2|3|5|5|||d|1
Paeonia szechuanica|Tree Peony|s|1.5|3|5|5|||d|1
Paeonia veitchii||h|0.8|0.8|5|6||||
Palaquium gutta|Gutta-Percha|c|20|20|||||e|2
Paliurus ramosissimus|Ma Jia Zi|s|6||7|7|||d|
Paliurus spina-christi|Christ's Thorn|s|5|5|7|8|10|12|d|1
Panax ginseng|Ginseng|h|0.8|0.7||||||2
Panax japonicus|Japanese Ginseng|h|0.6|||||||1
Panax pseudoginseng|Ginseng|h|1|0.7||||||1
Panax pseudoginseng notoginseng|San Qi|h|1.2|||||||1
Panax quinquefolius|American Ginseng|h|0.3|0.5|6|6||||1
Panax trifolius|Ground Nut|h|0.2||4|4||||1
Pancratium maritimum|Sea Daffodil|t|0.5|0.3|6|6|||e|1
Pandanus amaryllifolius|Fragrant Pandan|u|4|3|||||e|3
Pandanus conoideus|Marita|h|5|4|||||e|4
Pandanus julianettii|Karuka|s|4|3|||||e|4
Panicum antidotale|Blue Panic Grass|h|3|||||||1
Panicum capillare|Old Witch Grass|h|0.6|0.3|8|9||||2
Panicum decompositum|Native Millet|h|0.3|||||||2
Panicum maximum|Guinea grass. Green panic grass|h|2|0.1||||||1
Panicum miliaceum|European Millet|h|1|0.2|7|10||||3
Panicum obtusum|Vine Mesquite|h|0.8||8|9||||2
Panicum sonorum|Sauwi|h|1|||||||2
Panicum turgidum|Desert Grass. Turgid panic grass|h|1.5|0.2||||||2
Panicum urvilleanum|Desert Panicgrass|h|1|||||||2
Panicum virgatum|Switch Grass|h|1.8|0.3||||||
Papaver argemone|Prickly Poppy|h|0.4|0.2|6|7||||
Papaver dubium|Long-Head Poppy|h|0.5||6|7||||
Papaver nudicaule|Arctic Poppy|h|0.3|0.3|5|9|6|10||1
Papaver orientale|Oriental Poppy|h|1|0.8|5|6||||1
Papaver rhoeas|Corn Poppy|h|0.6|0.2|6|8|8|9||2
Papaver somniferum|Opium Poppy|h|0.6|0.2|7|8||||4
Paraderris elliptica|Derris|l|16|2||||||
Parajubaea cocoides|Quito Palm|c|15||||||e|1
Parietaria judaica|Pellitory Of The Wall|h|0.6|0.6|6|10||||2
Parietaria officinalis|Pellitory Of The Wall|h|0.6|0.6|6|10||||2
Parinari curatellifolia|Mbola|c|15|15|||||e|4
Paris polyphylla|Herb Paris|h|1|0.3|7|8||||1
Paris quadrifolia|Herb Paris|h|0.3||5|8||||
Parkia biglobosa|African Locust Bean|c|15|15|||||d|4
Parkinsonia aculeata|Jerusalem Thorn|u|7.5|7.5|||||e|3
Parkinsonia florida|Blue Palo Verde|u|5|||||||2
Parnassia cabulica||h||||||||
Parnassia palustris|Grass Of Parnassus|h|0.3|0.1|7|10|||e|
Paronychia argentea|Algerian Tea|h|0.1|0.5|7|8|||e|1
Paronychia capitata|Algerian Tea|h|||7|8|||e|1
Paronychia jamesii|Nailwort|h||||||||1
Parosella lanata|Woolly Parosella|h|0.6|||||||2
Parrotiopsis jacquemontiana||s|6|4|4|6|||d|
Parryella filifolia|Common Dunebroom|h||||||||
Parthenium argentatum|Guayule|s|1||||||e|
Parthenium integrifolium|Wild Quinine|h|1||7|8||||
Parthenocissus himalayana||l|18||5|7|9|10|d|2
Parthenocissus quinquefolia|Virginia Creeper|l|30||6|8|10|11|d|2
Parthenocissus tricuspidata|Boston Ivy|l|18||7|8|||d|1
Passiflora actinia|Passion Flower|l|10|10|6|9|9|11|e|3
Passiflora antioquiensis|Banana Passionfruit|l|5|0.5||||||4
Passiflora caerulea|Passion Flower|l|10|10|6|9|9|11|e|3
Passiflora edulis|Passion Flower|l|9||7|8|||e|4
Passiflora herbertiana||l|9|||||||2
Passiflora incarnata|Maypops - Passion Flower|l|6||6|7|9|11|e|3
Passiflora laurifolia|Yellow Granadilla|l|15|0.5|||||e|4
Passiflora ligularis|Sweet Grenadilla|l|5|0.5|||||e|5
Passiflora membranacea|Passion Flower|l|5|5|6|9|9|11|e|3
Passiflora mollisima|Banana Passion Fruit|l|5||7|9|||e|3
Passiflora popenovii|Granadilla de Quijos|l|8|0.5|||||e|4
Passiflora quadrangularis|Giant Granadilla|l|15|0.5|||||e|4
Passiflora species|Passion Flower|l|5|5|6|9|||e|3
Passiflora tarminiana|banana passionfruit|l|10|0.5|||||e|4
Passiflora tetrandra||l|9|||||||1
Passiflora tripartita mollissima|Banana Passionfruit|l|5|0.5|||||e|4
Passiflora umbilicata|Passion Flower|l|5|5|6|9|9|11|e|2
Passiflora x colvillii|Passion Flower|l|10|10|6|9|||e|2
Passiflora x exoniensis|Exeter passion flower|l|5|5|6|9|9|11|e|3
Pastinaca sativa|Parsnip|h|1|0.3|7|8|8|9||4
Patrinia scabiosifolia|Eastern Valerian|h|0.6||8|8||||1
Patrinia triloba||h|0.5|0.6|8|8||||1
Patrinia villosa||h|1||8|8||||1
Paullinia cupana|Guarana|l|10|1|||||e|4
Paullinia yoco|Yoco|l|15|2|||||e|4
Paulownia tomentosa|Foxglove Tree|c|15|10|5|5|||d|1
Pausinystalia johimbe|Yohimbe|c|25|20|||||e|
Pausinystalia macroceras|False johimbe|c|18|15|||||e|
Pavonia spinifex|Gingerbush|s|1.2|0.5|||||e|
Payena leeri|Balam suntei tree|c|30|25|||||e|2
Pectis angustifolia|Narrowleaf Pectis|h|0.3||7|10||||1
Pectis papposa|Chinchweed|h|0.3|||||||1
Pedicularis arctica|Arctic lousewort|h||||||||1
Pedicularis bicornuta||h||||||||
Pedicularis canadensis|Common Lousewort|h|0.4||7|8||||1
Pedicularis gloriosa||h|0.8|||||||1
Pedicularis hirsuta|Hairy lousewort|h|0.1|||||||1
Pedicularis kanei||h||||||||2
Pedicularis lanceolata|Swamp Lousewort|h|1|||||||1
Pedicularis langsdorffii|Lousewort|h||||||||1
Pedicularis longiflora tubiformis||h|0.2||5|10||||
Pedicularis oliveriana||h|0.5||6|8||||
Pedicularis pyramidata||h||||||||
Pedicularis resupinata|Lousewort|h|1|||||||1
Pedicularis sceptrum carolinum|Lousewort|h|1.2||8|8||||1
Pedicularis sudetica|Lousewort|h|0.3|||||||2
Peganum harmala|Syrian Rue|h|0.6|0.5||||||1
Pelargonium acetosum||s|0.6||5|7|||e|1
Pelargonium australe|Ivy Geranium|h|0.3|1|5|7||||1
Pelargonium bowkeri||h|||7|8||||1
Pelargonium capitatum|Rose-Scented Geranium|s|0.6|0.6|5|7|||e|
Pelargonium crispum|Lemon Geranium|s|0.7|0.3|5|8|||e|2
Pelargonium exstipulatum|Pennyroyal Geranium|s|1||||||e|1
Pelargonium fragrans|Nutmeg Geranium|s|0.3|0.3|5|8|||e|1
Pelargonium fulgidum||s|0.7||5|7|||e|
Pelargonium glutinosum|Pheasant's Foot Geranium|s|1.5||5|5|||e|
Pelargonium graveolens|Rose Geranium|s|1.2|0.8|5|7|||e|2
Pelargonium incrassatum||h|0.3||||||e|
Pelargonium odoratissimum|Apple Geranium|h|0.2|0.3|5|7|||e|2
Pelargonium peltatum|Ivy-Leaved Geranium|s|1.5|1.5|5|7|||e|1
Pelargonium quercifolium|Oak-Leaved Geranium|s|1.5|1|5|7|||e|
Pelargonium radens|Rasp-leaf pelargonium|s|1|1|6|8|||e|
Pelargonium tomentosum|Peppermint Geranium|s|0.5|0.7|5|7|||e|1
Pelargonium triste||h|0.5||7|7|||e|1
Pelargonium vitifolium|Grapeleaf geranium|s|1||7|7|||e|
Pelargonium zonale|Horseshoe geranium|h|1||8|8|||e|1
Pelecyphora vivipara|Spinystar Cactus|h|0.2|||||||2
Peltandra sagittifolia|White Arrow Arum|h|0.2||5|6||||2
Peltandra virginica|Green Arrow Arum|h|0.3||6|6||||3
Peltaria alliacea|Garlic Cress|h|0.3|0.3|6|6|||e|4
Peltaria turkmena||h|0.5|0.3|4|5|||e|4
Peltogyne floribunda|Purpleheart|c|25|20|||||d|
Peltogyne paniculata|Purpleheart|c|30|25|||||d|
Peltogyne purpurea|Purpleheart|c|30|25|||||d|
Peltogyne venosa|Purpleheart|c|30|25|||||d|
Peltophorum dasyrhachis|Peltophorum|c|25|25|||||d|
Peltophorum pterocarpum|Copperpod|c|20|20|||||e|
Pennisetum alopecuroides|Chinese Fountain Grass|h|1.5|0.5|8|9|||d|1
Pennisetum cereale||h||||||||1
Pennisetum glaucum|Pearl Millet|h|3||9|10|9|10||2
Pennisetum purpureum|Napier grass. Elephant grass|h|4|0.5||||||2
Pennisetum setaceum|Fountain grass|h|1.5|1.5||||||3
Penstemon acuminatus|Sand-Dune Penstemon|h|0.6|0.3|7|9||||
Penstemon confertus|Yellow Penstemon|h|0.6|0.3|7|9|||e|1
Penstemon grandiflorus|Large Beard Tongue|h|1.2||7|8||||
Penstemon procerus|Small-Flowered Penstemon|h|0.4|0.2|7|8||||1
Pentachondra pumila||s|0.1|0.5|6|7|||e|1
Pentaclethra macrophylla|African Oil Bean. Oil Bean Tree|c|30|30|||||e|3
Pentadiplandra brazzeana|Joy perfume tree|l|12|0.5|||||e|4
Pentaglottis sempervirens|Evergreen bugloss|h|1||5|6||||1
Penthorum sedoides|Virginian Stonecrop|h|1||7|9||||1
Peracarpa carnosa||h|0.2|||||||1
Peraphyllum ramosissimum|Squaw Apple|s|1.8||4|5|||d|2
Pereskia sacharosa|Guayapa|h|4|3|||||e|2
Pericome caudata|Mountain tail-leaf|h|1.8|||||||
Pericopsis angolensis|East African afrormosia|c|15|15|||||d|
Pericopsis elata|African-teak|c|40|30||||||
Perideridia gairdneri|Yampa|h|1.2||4|5||||5
Perideridia oregana|Squaw Potato|h|0.6|||||||3
Perilla frutescens|Shiso|h|0.6|0.3|7|8||||4
Perilla frutescens nankinensis|Purple Shiso|h|0.6|0.3|7|8||||4
Periploca graeca|Silk Vine|l|9||7|8|||d|
Peristrophe japonica||h|0.5|||||||
Perovskia atriplicifolia|Russian Sage|h|1.5|1|9|10||||1
Persea americana|Avocado|c|15|25|||||e|5
Persea borbonia|Red Bay|c|15||4|5|||e|1
Persea duthiei||u|||||||e|
Persea edulis||u|||||||e|1
Persea gammieana||c|15||||||e|
Persea villosa||u|||||||e|
Persicaria odorata|Vietnamese coriander|h|0.2|0.3||||||3
Persoonia acerosa||s|1.8||||||e|2
Persoonia arborea||s|6||||||e|2
Persoonia chamaepeuce|Dwarf Geebung|s|0.3||6|7|||e|2
Persoonia curvifolia||s|1||||||e|2
Persoonia fastigiata||s|1||||||e|2
Persoonia gunnii||s|3.5||||||e|2
Persoonia juniperina||s|0.8||||||e|2
Persoonia levis|Broad-Leaved Geebong|s|5||7|8|||e|2
Persoonia linearis||s|5||7|8|||e|2
Persoonia mollis||s|1.8||||||e|2
Persoonia oxycocceoides||s|1||||||e|2
Persoonia pinifolia|Pin-Leaf Geebung|s|3.5||7|8|||e|2
Persoonia rigida||s|||6|6|||e|2
Persoonia subvelutina||s|4.5||||||e|2
Petasites albus|Butterbur|h|0.6|1|4|5||||2
Petasites frigidus|Sweet Coltsfoot|h|0.2|1|4|5||||2
Petasites hybridus|Butterbur|h|1|3|3|5||||
Petasites hyperboreus|Arctic Sweet Coltsfoot|h|0.2|1|4|5||||2
Petasites japonicus|Sweet Coltsfoot|h|0.6|1.5|2|2||||3
Petasites palmatus|Sweet Butterbur|h|0.4|1|2|4||||2
Petasites saggitatus|Arrowleaf Sweet Coltsfoot|h|0.2|1|5|6||||2
Petasites speciosa||h||||||||2
Petasites vitifolius|Arctic sweet coltsfoot|h|0.6|1||||||1
Peteria scoparia|Rush peteria|h|0.3|||||||1
Petiveria alliacea|Guinea Hen Weed|h|1|0.3|||||e|
Petroselinum crispum|Parsley|h|0.6|0.3|6|8||||4
Petroselinum crispum tuberosum|Hamburg Parsley|h|0.6|0.3|6|8||||4
Petroselinum segetum|Corn Caraway|h|1||8|9||||1
Peucedanum cervaria||h|1.5|||||||
Peucedanum japonicum||h|0.6||7|8||||1
Peucedanum multivittatum||h||||||||1
Peucedanum officinale|Hog's Fennel|h|1.2||7|9||||
Peucedanum oreoselinum||h|1|||||||
Peucedanum ostruthium|Masterwort|h|1.2||6|8||||2
Peucedanum palustre|Marsh Hog's Fennel|h|1.5||7|9||||1
Peucedanum praeruptorum|Qian Hu|h|0.8||8|9||||
Peucedanum terebinthaceum||h|0.6||7|9||||1
Peumus boldus|Boldu|u|6||8|9|||e|2
Pfaffia paniculata|Pfaffia|l|1|0.2||||||
Phacelia ramosissima|Branching Phacelia|h||||||||1
Phacelia tanacetifolia|Fiddleneck|h|0.6|0.3|7|9||||
Phalaris arundinacea|Canary Grass|h|1.5|3|7|9||||
Phalaris canariensis|Canary Grass|h|1||7|9||||2
Phalaris minor|Small Canary Grass|h|1.2|0.5|6|7||||1
Phaseolus acutifolius|Tepary Bean|l|2|||||||3
Phaseolus acutifolius var. acutifolius|Sharpleaf Tepary Bean|l|2|||||||3
Phaseolus coccineus|Runner Bean|h|3|1|7|9|8|10||4
Phaseolus filiformis|Frijolillo|l|2|||||||2
Phaseolus lunatus|Lima Bean|l|6||7|9||||4
Phaseolus maculatus|Metcalfe Bean|l|4|||||||3
Phaseolus polystachios|Thicket Bean. Wild bean|l|3|0.2||||||2
Phaseolus vulgaris|French Bean|h|2||7|9||||5
Phellodendron amurense|Amur Cork Tree|c|12|15|6|6|9|10|d|1
Phellodendron amurense sachalinense||c|12||||||d|
Phellodendron chinense|Chinese Cork Tree|c|10|10|6|6|||d|
Phellodendron lavallei|Lavalle corktree|c|10||6|7|||d|1
Philadelphus coronarius|Mock Orange|s|4|4|6|6|||d|
Philadelphus delavayi||s|4|3|6|7|||d|
Philadelphus lewisii|Mock Orange|s|3.6||6|7|||d|
Philadelphus microphyllus|Littleleaf Mock Orange|s|1.2||6|6|||d|1
Philadelphus pubescens|Hoary mock orange|s|5|6|6|7|||d|
Philadelphus purpurascens||s|4|2|6|7|||d|
Philadelphus x virginalis|Mock Orange|s|3|2.5|7|8|||d|
Phillyrea latifolia||u|8|8|4|5|||e|1
Phleum pratense|Timothy|h|1||7|7||||
Phlomis fruticosa|Jerusalem Sage|s|1.3|1.5|7|8|||e|
Phlomis lychnitis|Lamwick Plant|s|0.5||6|8|||d|1
Phlomis russeliana|Jerusalem Sage|h|1|0.6|7|8|||e|
Phlomis samia||h|1|1.5|5|7||||
Phlomis tuberosa|Tuberous Jerusalem sage|h|1.5|1|7|8||||2
Phlomis umbrosa||h|1||7|7||||
Phlox divaricata|Wild blue phlox|g|0.5|1|||||e|
Phlox nivalis|Pine phlox|g|0.3|0.5||||||
Phlox paniculata|Garden Phlox|h|1.2|0.6|6|9||||
Phlox stolonifera|Creeping phlox|g|0.3|0.5|||||e|
Phlox subulata|Moss phlox|g|0.1|0.4|||||e|
Phoenix canariensis|Canary Island Date Palm|c|12|8|||||e|3
Phoenix dactylifera|Date Palm|c|25|7|||||e|5
Phoenix reclinata|Senegal Date Palm|u|6|4|||||e|1
Phoenix sylvestris|Wild Date Plum|c|15|||||||1
Phoradendron leucarpum|False Mistletoe|s|1|1|2|4|||e|
Phormium cookianum|Wharariki|h|1.2|0.3|7|8|||e|2
Phormium tenax|New Zealand Flax|h|3|2|6|7|||e|2
Photinia arbutifolia|Christmas Berry|u|6|8|8|8|11|12|e|2
Photinia arguta||s|4||||||e|1
Photinia bodinieri||c|15||5|5|9|10|e|1
Photinia davidiana||h|6|||||||
Photinia glabra|Japanese Photinia|s|6||5|5|9|10|e|1
Photinia parvifolia||s|3||5|5|8|9|d|1
Photinia serratifolia|Taiwanese photinia|s|8||4|4|||e|
Photinia villosa|Oriental photinia|s|5|5|5|5|8|9|d|1
Photinia x fraseri|Red Tip Photinia|s|3||||||e|
Phragmites australis|Common Reed|h|3.6|3|7|9|8|10||5
Phryma leptostachya|Lopseed|h|0.4||7|9||||
Phyla nodiflora|Frogfruit|h|0.2|1|5|9||||1
Phyllanthus emblica|Emblica|s|15|15|||||d|3
Phyllocladus alpinus|Alpine Celery Pine|s|9||||||e|
Phyllocladus aspleniifolius|Celery Top Pine|c|10|5|||||e|
Phyllocladus trichomanoides|Tanekaha|u|8|5|||||e|
Phyllospadix scouleri|Surf Grass|h|0.1||5|8||||2
Phyllospadix torreyi|Sea Grass|h|2|||||||2
Phyllostachys angusta|Stone Bamboo|s|5||||||e|3
Phyllostachys arcana|Half-Black Bamboo|s|6||||||e|3
Phyllostachys aurea|Golden Bamboo|s|6|6|||||e|5
Phyllostachys aureosulcata|Yellow-Groove Bamboo|s|6|6|||||e|4
Phyllostachys bambusoides|Madake|s|8|8|||||e|4
Phyllostachys bissetii||s|5||||||e|
Phyllostachys dulcis|Sweetshoot Bamboo|s|7||||||e|4
Phyllostachys edulis|Moso-Chiku|s|8||||||e|4
Phyllostachys flexuosa|Zig-Zag Bamboo|s|6|6|||||e|3
Phyllostachys glauca||s|5||||||e|3
Phyllostachys iridescens||s|5||||||e|3
Phyllostachys makinoi|Kei-Chiku|s|6||||||e|3
Phyllostachys meyeri|Meyer Bamboo|s|5||||||e|
Phyllostachys nidularia|Big-Node Bamboo|s|6|6|||||e|5
Phyllostachys nigra|Black Bamboo|s|7.5|6|||||e|4
Phyllostachys nigra henonis|Ha-Chiku|s|6||||||e|4
Phyllostachys nigra punctata|Kurodake|s|6||||||e|4
Phyllostachys nuda|Nude Sheath Bamboo|s|5||||||e|4
Phyllostachys parvifolia||s|6||||||e|3
Phyllostachys praecox|Violet Bamboo|s|6||||||e|3
Phyllostachys propinqua||s|6||||||e|3
Phyllostachys purpurata||s|||||||e|3
Phyllostachys rubromarginata|Reddish bamboo|s|8||||||e|3
Phyllostachys sulphurea|Ougon-Kouchiku|s|6||||||e|
Phyllostachys sulphurea viridis|Kou-Chiku|s|4||||||e|4
Phyllostachys viridiglaucescens|Greenwax golden bamboo|s|6|7|||||e|4
Phyllostachys vivax|Giant Timber Bamboo|s|10||||||e|3
Physaliastrum echinatum||h|0.6||6|8|7|9||1
Physalis acutifolia|Sharp-Leaf Ground Cherry|h||||||||2
Physalis alkekengi|Winter Cherry|h|0.3|0.6|7|7||||2
Physalis alkekengi franchetii|Winter Cherry|h|0.5|1|7|7||||2
Physalis angulata|Cutleaf Ground Cherry|h|0.8||7|9||||3
Physalis angustifolia|Coastal groundcherry|h||||||||2
Physalis arenicola|Cypresshead groundcherry|h||||||||2
Physalis carpenteri|Carpenter's groundcherry|h||||||||2
Physalis caudella|Southwestern groundcherry|h||||||||2
Physalis crassifolia|Yellow nightshade groundcherry|h|0.3|||||||2
Physalis foetens||h|0.6|||||||2
Physalis foetens neomexicana||h|0.6|||||||2
Physalis greenei||h|0.3|||||||2
Physalis hederaefolia cordifolia|Ground Cherry|h|0.3|||||||2
Physalis heterophylla|Clammy Ground Cherry|h|0.9|1|7|9||||3
Physalis ixocarpa|Tomatillo|h|1.2||7|9|8|10||4
Physalis lanceolata|Ground Cherry|h|0.4|||||||2
Physalis latiphysa|Broadleaf groundcherry|h||||||||2
Physalis macrophysa|Bladder Ground Cherry|h|1.5|||||||2
Physalis minima|Sunberry|h|0.5|||||||3
Physalis missouriensis|Missouri groundcherry|h|1|||||||2
Physalis obscura||h|1|||||||2
Physalis peruviana|Goldenberry|h|1.2||7|10|8|11||5
Physalis philadelphica|Wild Tomatillo|h|0.6||7|9|8|10||4
Physalis pruinosa|Strawberry Tomato|h|0.6||7|9||||3
Physalis pubescens|Ground Cherry|h|0.5|||||||4
Physalis pumila|Prairie Ground Cherry|h|0.3|||||||2
Physalis subglabrata|Longleaf groundcherry|h|1.5||8|9||||2
Physalis variovestita|Field groundcherry|h||||||||2
Physalis virginiana|Virginia Ground Cherry|h|0.6|||||||2
Physalis virginiana sonorae||h||||||||2
Physalis viscosa|Sticky Ground Cherry|h|0.6|||||||4
Physalis wrightii|Sharpleaf groundcherry|h|1|||||||2
Physocarpus opulifolius|Ninebark|s|3|4|6|7|||d|
Phytelephas aequatorialis|Vegetable ivory|c|12|5|||||e|2
Phytelephas macrocarpa|Vegetable Ivory|u|3.5|3|||||e|2
Phyteuma japonicum||h|1||6|8||||2
Phyteuma orbiculare|Roundheaded Rampion|h|0.5||6|8||||2
Phyteuma spicatum|Spiked Rampion|h|0.7|0.3|7|8||||2
Phytolacca acinosa|Indian Poke|h|1.5|1|7|8||||2
Phytolacca americana|Pokeweed|h|2|1.5|8|9|9|11||3
Phytolacca dioica|Bella Sombra|u|4||||||e|2
Phytolacca dodecandra|Endod|s|4|2|||||e|2
Phytolacca esculenta||h|1||7|8||||2
Picea abies|Norway Spruce|c|30|10|5|6|10|11|e|2
Picea asperata|Chinese Spruce|c|40||4|4|10|11|e|2
Picea brachytyla|Sargent Spruce|c|40||4|5|10|11|e|2
Picea breweriana|Weeping Spruce|c|15|5|5|5|10|11|e|2
Picea engelmannii|Mountain Spruce|c|20|6|||9|9|e|2
Picea glauca|White Spruce|c|15|5|||9|9|e|2
Picea glehnii|Sakhalin Spruce|c|30||||9|10|e|2
Picea jezoensis|Yezo Spruce|c|35||||9|10|e|2
Picea mariana|Black Spruce|c|20|4|||10|11|e|2
Picea omorika|Serbian Spruce|c|25|5|5|5|10|11|e|2
Picea orientalis|Caucasian Spruce|c|20|5|5|5|10|11|e|2
Picea pungens|Blue Spruce|c|20|5|||9|10|e|2
Picea purpurea|Purple-Coned Spruce|c|45||4|5|9|10|e|2
Picea rubens|Red Spruce|c|30||||10|11|e|2
Picea sitchensis|Sitka Spruce|c|50|10|5|5|9|10|e|2
Picea smithiana|Morinda Spruce|c|30|6|||10|11|e|2
Picrasma excelsa|Jamaican Quassia|c|20|15|||||d|2
Picrasma quassioides|Nigaki|c|10|7|5|5|10|10|d|1
Picris echioides|Bristly Ox-Tongue|h|0.9|0.4|6|10||||2
Picris hieracioides|Hawkweed Ox-Tongue|h|0.9|0.3|7|10||||2
Picrorhiza kurroa|Kuru|h||||||||
Picrorhiza scrophulariiflora|Hu Huang Lian|h|0.1||7|8||||
Pieris japonica|Lily Of The Valley Bush|s|4|4|4|5|||e|
Pilosella officinarum|Mouse-Ear Hawkweed|h|0.2|0.2|5|8||||
Pimelea arenaria||s|0.2|0.5|5|6|||e|1
Pimelea axiflora||s|3.5||||||e|
Pimelea ligustrina||s|2.5||||||e|
Pimelea microcephala|Mallee Riceflower|s|4.5||||||e|1
Pimelea pauciflora|Poison Pimelea|s|3||5|6|||e|
Pimelea prostrata||s|0.1|0.4|5|6|||e|1
Pimpinella anisum|Aniseed (Saunf - Hindi)|h|0.5|0.2|7|7|8|9||4
Pimpinella diversifolia||h|0.9||6|9||||
Pimpinella major|Greater Burnet Saxifrage|h|0.8|0.3|6|7||||1
Pimpinella saxifraga|Burnet Saxifrage|h|1|0.3|6|7|7|8||2
Pinckneya pubens|Bitter Bark|s|6||5|5|||d|
Pinellia pedatisecta|Hu Zhang|t|0.2|0.2|7|8||||
Pinellia ternata|Ban Xia|t|0.2|0.2|7|8||||1
Pinellia tripartita||t|0.5|0.2|7|8||||
Pinguicula vulgaris|Butterwort|h|0.1||5|7||||1
Pinus albicaulis|White-Bark Pine|c|20||5|6|9|9|e|4
Pinus aristata|Bristle-Cone Pine|c|12|4|||10|10|e|2
Pinus armandii|Chinese White Pine|c|15|8|6|6|10|10|e|4
Pinus ayacahuite|Mexican White Pine|c|55||||10|10|e|2
Pinus banksiana|Jack Pine|c|12|5|5|5|1|2|e|2
Pinus brutia|Calabrian pine|c|30|25|||||e|2
Pinus bungeana|Lace-Bark Pine|c|10|6|4|5|10|10|e|3
Pinus californiarum||c|10||||10|10|e|1
Pinus caribaea|Caribbean Pine. Caribbean pitch pine|c|30|20|||||e|2
Pinus cembra|Swiss Stone Pine|c|15|6|5|6|9|9|e|4
Pinus cembra sibirica|Siberian Pine|c|30||5|6|9|9|e|4
Pinus cembroides|Mexican Pine Nut|u|8|5|5|6|10|10|e|4
Pinus cembroides orizabensis|Mexican Pine Nut|c|15||||10|10|e|4
Pinus contorta|Beach Pine|c|15|8|5|5|1|2|e|3
Pinus contorta latifolia|Lodgepole Pine|c|15|8|5|5|||e|
Pinus coulteri|Big-Cone Pine|c|18|7|6|6|1|2|e|4
Pinus culminicola|Cerro Potosi Pinyon|u|5||||10|10|e|2
Pinus densiflora|Japanese Red Pine|c|15|7|6|6|1|2|e|2
Pinus discolor|Border pinyon|c|15||||10|10|e|3
Pinus echinata|Short-Leaf Pine|c|35||4|5|||e|2
Pinus edulis|Rocky Mountain Piñon|c|15||||10|10|e|4
Pinus elliottii|Slash Pine|c|25|18|||||e|2
Pinus flexilis|Limber Pine|c|25||5|6|9|10|e|3
Pinus gerardiana|Chilghoza Pine|c|25||5|6|10|10|e|3
Pinus halepensis|Aleppo Pine|c|15|7|||||e|2
Pinus henryi||c|25||||||e|2
Pinus jeffreyi|Jeffrey Pine|c|25|6|||1|2|e|3
Pinus johannis|Johann's pine|c|10||||10|10|e|3
Pinus koraiensis|Korean Nut Pine|c|20||5|5|9|9|e|4
Pinus lambertiana|Sugar Pine|c|75||5|6|10|10|e|3
Pinus leiophylla|Smooth-Leaf Pine|c|30||||||e|2
Pinus massoniana|Chinese Red Pine|c|25||||||e|2
Pinus merkusii|Sumatran pine|c|50|30|||||e|1
Pinus monophylla|Single Leaf Piñon|c|10||||10|10|e|4
Pinus montezumae|Montezuma Pine|c|20|7|||||e|1
Pinus monticola|Western White Pine|c|60||||10|10|e|2
Pinus mugo|Dwarf Mountain Pine|u|4.5|8|6|6|||e|1
Pinus muricata|Bishop's Pine|c|20|6|6|6|1|2|e|2
Pinus nelsonii||u|9||||10|10|e|2
Pinus nigra|Austrian Pine|c|30|8|5|6|||e|1
Pinus nigra laricio|Corsican Pine|c|30|8|5|6|||e|1
Pinus oocarpa|Oocarpa Pine|c|20|12|||||e|1
Pinus palustris|Pitch Pine|c|30|5|3|4|||e|1
Pinus parviflora|Japanese White Pine|c|15|6|||10|10|e|4
Pinus patula|Mexican Weeping Pine|c|50||||||e|1
Pinus pinaster|Maritime Pine|c|20|7|5|5|||e|2
Pinus pinea|Italian Stone Pine|c|10|10|5|6|4|4|e|4
Pinus ponderosa|Ponderosa Pine|c|25|7|6|6|10|10|e|3
Pinus pumila|Dwarf Siberian Pine|s|3|5|||9|9|e|3
Pinus pungens|Prickle Pine|c|15||||||e|1
Pinus quadrifolia|Parry Piñon|c|15||||10|10|e|4
Pinus radiata|Monterey Pine|c|65|10|2|3|||e|1
Pinus remota|Paper-Shell Piñon|s|7||||10|10|e|3
Pinus resinosa|Red Pine|c|35||||||e|1
Pinus rigida|Northern Pitch Pine|c|15|7|||||e|1
Pinus roxburghii|Chir Pine|c|40||||4|4|e|2
Pinus sabiniana|California foothill pine|c|25||5|6|1|2|e|4
Pinus serotina|Pond Pine|c|30||||||e|1
Pinus strobiformis|Southwestern White Pine|c|25||5|6|9|10|e|2
Pinus strobus|White Pine|c|20|5|||10|10|e|2
Pinus sylvestris|Scot's Pine|c|25|10|5|5|||e|2
Pinus tabuliformis|Chinese Red Pine|c|20||||||e|1
Pinus taeda|Loblolly Pine|c|40||3|5|||e|1
Pinus teocote|Twisted Leaf Pine|c|30||||||e|1
Pinus thunbergii|Japanese Black Pine|c|15|7|4|5|||e|2
Pinus torreyana|Soledad Pine|c|20||1|3|11|2|e|3
Pinus veitchii||c|25||5|6|9|10|e|3
Pinus virginiana|Scrub Pine|c|15|6|||10|2|e|2
Pinus wallichiana|Himalayan Blue Pine|c|25|10|5|6|9|10|e|2
Piper betle|Betel|l|5|0.5|||||e|2
Piper nigrum|Black Pepper|l|6|1|||||e|4
Piper sarmentosum|Betel Leaf|l|10|0.2|||||e|3
Piptadenia gonoacantha|Pau jacaré - alligator stick|c|15|15|||||d|
Piptadenia stipulacea|Piptadenia bearing stipules|u|4|4|||||d|
Pistacia atlantica|Betoum|c|20||||||d|2
Pistacia atlantica cabulica||u|||||||d|1
Pistacia chinensis|Chinese Pistache|u|9||4|6|10|10|d|2
Pistacia chinensis integerrima||u|9||||||d|2
Pistacia lentiscus|Mastic Tree - Pistachier Lentisque|s|5|3|5|7|||e|2
Pistacia terebinthus|Terebinth|u|9|6|5|7|10|11|d|2
Pistacia vera|Pistachio|c|10||||||d|3
Pisum sativum|Garden Pea|h|2||5|9|7|10||4
Pisum sativum arvense|Field Pea|h|2||5|9|7|10||3
Pisum sativum elatius|Wild Pea|h|2||5|9||||4
Pisum sativum macrocarpon|Sugar Pea|h|2||5|9||||4
Pithecellobium dulce|Manila Tamarind|c|15|15|||||e|4
Pittosporum balansae||s|3||4|6|8|12|e|1
Pittosporum bicolor|Banyalla|s|5||11|4|||e|
Pittosporum crassifolium|Karo|s|5|3|5|5|||e|
Pittosporum eugenioides|Tarata|c|10|5|4|5|||e|1
Pittosporum phillyreoides|Weeping Pittosporum|s|4.5||||||e|2
Pittosporum ralphii|Ralph's desertwillow|s|4|3|5|5|||e|
Pittosporum resiniferum|Petroleum nut|c|25|20|||||e|
Pittosporum tenuifolium|Tawhiwhi|u|7|4|5|5|||e|2
Pittosporum tobira|Tobira|s|6|4|4|5|||e|
Pittosporum undulatum|Cheesewood|c|12|8|5|7|||e|
Pityrocarpa moniliformis|Necklace Pityrocarpa|u|7|7|||||d|
Plagianthus regius||c|18||5|5|||d|
Plagiobothrys fulvus campestris|Fulvous Popcornflower|h|0.6|||||||2
Planchonella australis|Black Apple|u||||||||3
Plantago affra|Psyllium|h|0.6|0.2||||||1
Plantago amplexicaulis||h|0.1|||||||1
Plantago arenaria|French Psyllium|h|0.3|0.3|7|8||||1
Plantago asiatica|Che Qian Zi|h|0.5|0.3|7|8||||1
Plantago australis|Mexican Plantain|h|0.2|0.2||||||1
Plantago camtschatica||h|0.3|||||||1
Plantago coronopus|Buck's-Horn Plantain|h|0.3|0.3|5|7||||3
Plantago crassifolia||h|0.2|||||||1
Plantago cunninghamii||h||||||||
Plantago debilis||h|0.4|||||||
Plantago decipiens||h|0.2|||||||1
Plantago depressa||h||||||||1
Plantago hakusanensis||h|0.1|||||||1
Plantago juncoides||h||||||||1
Plantago lanceolata|Ribwort Plantain|h|0.5|0.2|4|8|6|9||2
Plantago major|Common Plantain|h|0.1|0.1|5|9|7|10||2
Plantago maritima|Sea Plantain|h|0.2|0.2|6|8|8|9||3
Plantago media|Hoary Plantain|h|0.1|0.1|5|8||||2
Plantago oliganthus||h|0.2|||||||1
Plantago ovata|Blond Psyllium|h||||||||2
Plantago psyllium|Fleawort|h|0.6|0.3||||||2
Plantago rugelii|Blackseed Plantain|h|0.1|||||||1
Platanthera bifolia|Butterfly Orchid|h|0.5||5|7||||2
Platanthera dilatata|White Bog-Orchid|h|0.5||5|8||||3
Platanus occidentalis|Buttonwood|c|30|30|5|5|||d|1
Platanus orientalis|Oriental Plane|c|30|30|5|5|||d|
Platonia insignis|Bakuri|c|25|20|||||e|4
Platycarya strobilacea||c|12|12|6|8|||d|1
Platycodon grandiflorus|Balloon Flower|h|0.5|0.4|7|8||||2
Platycrater arguta||s|1|0.5|7|7|||d|1
Platymiscium trinitatis|Macacauba|c|22|18||||||
Platymiscium ulei|Macacauba|c|25|20|||||d|
Platystemon californicus|Creamcups|h|0.3|0.1|6|8||||1
Plectranthus kameba||h|1|||||||1
Plectranthus rotundifolius|Chinese Potato|h|0.6|0.4||||||3
Pleioblastus gramineus||s|3||||||e|2
Pleioblastus hindsii|Hinds' cane-bamboo|s|3.5|1|||||e|3
Pleioblastus humilis||s|2||||||e|
Pleioblastus humilis pumilus||s|1|3|||||e|
Pleioblastus intermedius||s|3||||||e|
Pleioblastus juxianensis||s|2||||||e|
Pleioblastus maculatus||s|4||||||e|
Pleioblastus pygmaeus|Dwarf Fern-Leaf Bamboo|s|0.3||||||e|
Pleioblastus pygmaeus distichus|Pigmy Bamboo|s|0.8||||||e|
Pleioblastus simonii|Medake|s|4.5||||||e|3
Pleioblastus variegatus|Dwarf White-Striped Bamboo|s|0.8|2|||||e|
Pleurospermum austriacum||h|1||7|8||||1
Pleurospermum camtschaticum||h|1.5||6|7||||1
Pleurospermum condollei||h|0.4|||||||
Pleurospermum uralense||h|1||6|7||||1
Plinia cauliflora|Jaboticaba|c|13|10|||||e|4
Plinia edulis|Cambuca|u|7|5|||||e|4
Plukenetia conophora|Conophor. Nigerian walnut. Awusa nut|l|18|0.4|||||e|4
Plukenetia volubilis|Inca peanut|l|2|0.2|||||e|3
Plumbago europaea|Plumbago|h|1||9|9||||
Poa annua|Annual Meadow Grass|h|0.3|0.2|2|11||||
Poa fendleriana|Mutton Grass|h|0.5|||||||1
Poa flabellata|Tussock grass|h|2|||||||1
Poa pratensis|Kentucky Blue Grass|h|1||5|7||||1
Poa scabrella|Pine Bluegrass|h|1|||||||1
Podocarpium oldhamii||h|1.2||8|9|9|10||2
Podocarpium podocarpum||h|1.2|||||||1
Podocarpium podocarpum fallax||h|1||9|11|10|12||1
Podocarpium podocarpum japonicum||h|1.2||8|9|9|11||2
Podocarpus alpinus|Tasmanian Podocarp|s|2|2.5|||10|10|e|2
Podocarpus elatus|Australian Plum|c|30||||10|10|e|2
Podocarpus lawrencei||c|10||||10|10|e|2
Podocarpus macrophyllus|Kusamaki|c|10|5|4|5|10|10|e|2
Podocarpus neriifolius|Oleander Podocarp|c|25|25|||||e|2
Podocarpus nivalis|Alpine Totara|s|3|5|||10|10|e|3
Podocarpus nubigenus|Chilean Podocarp|c|20||||10|10|e|2
Podocarpus salignus|Willowleaf Podocarp|c|12|5|||10|10|e|2
Podocarpus totara|Totara|c|30||||10|10|e|3
Podolepis jaceoides|Copperwire Daisy|h|0.6||7|8||||1
Podophyllum aurantiocaule||h|0.3|0.3|5|6|7|8||2
Podophyllum hexandrum|Himalayan May Apple|h|0.5|0.3|5|6|7|8||2
Podophyllum peltatum|American Mandrake|h|0.3|0.3|5|6|7|8||2
Podophyllum pleianthum||h|0.3|0.3|5|6|7|8||2
Podophyllum versipelle||h|0.3|0.3|5|6|7|8||2
Pogogyne douglasii parviflora|Mesamint|h|0.3|||||||2
Pogontherum crinitum||h|0.3|||||||
Polemonium caeruleum|Jacob's Ladder|h|0.4|0.4|6|7||||
Polemonium reptans|Abcess Root|h|0.3|0.4|4|5||||
Polianthes tuberosa|Tuberose|t|1|0.2||||||1
Poliomintha incana|Rosemary Mint|s|1|||||||1
Polygala amara|Bitter Milkwort|h|0.2||6|8||||
Polygala japonica||h|0.3|||||||1
Polygala reinii||h|0.3|||||||
Polygala senega|Senega Snake Root|h|0.3|0.3|6|6||||
Polygala sibirica|Yuan Zhi|h|0.2|||||||1
Polygala tenuifolia|Yuan Zhi|h|0.2|0.2||||||1
Polygala theezans||h||||||||1
Polygala vulgaris|Milkwort|h|0.4||5|9||||1
Polygonatum biflorum|Small Solomon's Seal|h|1||5|5||||2
Polygonatum cirrhifolium||h|1.2||5|7||||2
Polygonatum commutatum|King Solomon's Seal|h|2|0.6|5|5||||2
Polygonatum cyrtonema||h|||5|6||||
Polygonatum falcatum||h|0.6|0.5|4|4||||2
Polygonatum humile||h|0.3||5|6||||2
Polygonatum inflatum||h|0.6||5|7||||2
Polygonatum involucratum||h|0.3||5|6||||2
Polygonatum kingianum||h|2||4|5||||
Polygonatum lasianthum||h|0.6|||||||2
Polygonatum macropodum||h|1||5|6||||2
Polygonatum maximowiczii||h|1|||||||2
Polygonatum multiflorum|Solomon's Seal|h|1.2|0.3|6|6||||2
Polygonatum odoratum|Solomon's Seal|h|0.9|0.3|5|7||||2
Polygonatum odoratum thunbergii||h|0.5||4|4||||2
Polygonatum pubescens|Hairy Solomon's Seal|h|1||4|6||||2
Polygonatum sibiricum|Huang Jing|h|1||5|6||||2
Polygonatum stenanthum||h|1.2|||||||2
Polygonatum verticillatum|Whorled Solomon's Seal|h|1.2|0.5|6|7||||2
Polygonum alaskanum|Alaska Wild Rhubarb|h|1.8|||||||2
Polygonum alpinum|Alpine Knotweed|h|1|1|6|7||||2
Polygonum amphibium|Willow Grass|h|0.3||7|9||||1
Polygonum arenastrum|Small-Leaved Knotweed|h|0.3||6|10||||2
Polygonum aviculare|Knotweed|h|0.3||6|10|8|10||2
Polygonum barbatum|Joint Weed|h|0.8||8|9||||1
Polygonum bistorta|Bistort|h|0.5|0.5|6|9|8|10||3
Polygonum bistortoides|American Bistort|h|0.5||7|8||||3
Polygonum bungeanum|Bunge's smartweed|h|0.8||7|8|8|9||1
Polygonum coccineum|Water Smartweed|h|0.5|||||||1
Polygonum conspicuum||h|0.6||7|10||||1
Polygonum convolvulus|Black Bindweed|h|1.2||7|10||||1
Polygonum divaricatum||h|1||7|8|8|9||1
Polygonum douglasii|Knotweed|h|0.3|||||||2
Polygonum dumetorum|Climbing false buckwheat|h|1.8||7|9||||1
Polygonum equisetiforme||h|1|1|8|10|||e|1
Polygonum fugax||h||||||||3
Polygonum hydropiper|Smartweed|h|0.8||7|9||||2
Polygonum japonicum|Japanese Knotweed|h|3|5|7|10|8|10||3
Polygonum lapathifolium|Curlytop Knotweed|h|0.8|||||||1
Polygonum limosum||h|1.8||7|8|8|9||1
Polygonum longisetum|Oriental lady's thumb|h|0.5||5|6|6|8||1
Polygonum maackianum||h|0.8||7|9|8|10||1
Polygonum manshuriense|Asian Bistort|h|0.8||6|7||||
Polygonum microcephalum||h|0.5|0.5||||||1
Polygonum minus|Pygmy smartweed|h|0.3||8|9||||1
Polygonum molle||h|2.5||7|7|8|10||2
Polygonum multiflorum|He Shou Wu|l|4.5||9|10|10|11||2
Polygonum nepalense|Nepalese smartweed|h|0.3||6|9|7|10||1
Polygonum orientale|Prince's Feather|h|1.5||8|10|9|11||2
Polygonum pensylvanicum|Pennsylvania Smartweed|h|0.7||4|12||||
Polygonum perfoliatum|Asiatic tearthumb|h|1.8||7|8|8|10||1
Polygonum persicaria|Red Leg|h|0.6||6|10|8|10||1
Polygonum polymorphum||h||||||||1
Polygonum polystachyum|Himalayan Knotweed|h|1.8|1.5|7|9|9|10||2
Polygonum pubescens||h|0.6||8|9|9|10||1
Polygonum rigidum||h|0.5||6|8|7|9||1
Polygonum rumicifolium||h||||||||1
Polygonum runcinatum||h|0.5|||||||1
Polygonum sachalinense|Giant Knotweed|h|3.6|3|7|10|8|10||2
Polygonum sagittatum|False Buckwheat|h|0.6||7|10||||
Polygonum salicifolium|Knotweed|h||||||||1
Polygonum sibiricum||h|0.3||7|9|7|9||1
Polygonum taquettii||h|0.3||8|9|9|10||1
Polygonum thunbergii||h|1||7|9|8|10||1
Polygonum tinctorium||h|0.8||7|8|9|11||1
Polygonum truellum||h||||||||1
Polygonum virginianum|Jumpseed|h|0.6|0.6|8|10|9|11||1
Polygonum viviparum|Alpine Bistort|h|0.3|0.3|6|8||||3
Polygonum weyrichii||h|1.5||7|9||||2
Polygonum yokusaianum||h|0.6||6|9|7|10||1
Polymnia edulis|Yacon Strawberry|h|1|0.6||||||4
Polymnia uvedalia|Bearsfoot|h|2.7||9|9||||
Polypodium glycyrrhiza|Licorice Fern|h|0.5|0.5||||||1
Polypodium lineare||h|0.3||||||e|
Polypodium vulgare|Polypody|h|0.3|0.3|||||e|2
Polypogon monspeliensis|Annual Beardgrass|h|0.8||6|7||||1
Polyscias fruticosa|Ming Aralia|s|2.5|2|||||e|2
Polyscias sambucifolia|Elderberry Panax|s|4.5||5|6|||e|
Polystichum acrostichoides|Christmas Fern|h|0.6|0.5|||||e|1
Polystichum aculeatum|Hard Shield Fern|h|0.8|0.5|||||e|1
Polystichum munitum|Giant Holly Fern|h|1|0.3|||||e|1
Polytaenia nuttallii|Nuttall's prairie parsley|h|0.6|0.4||||||1
Polytrichum commune|Common haircap|h|0.2|0.3|||||e|
Polytrichum juniperinum|Hair-Cap Moss|h|||||||e|
Poncirus trifoliata|Bitter Orange|s|3|3|4|5|9|11|d|3
Pongamia pinnata|Pongam|c|20|20|||||e|
Pontederia cordata|Pickerel Weed|h|0.8|0.5|7|9||||3
Populus 'Balsam Spire'|Tacatricho 32|c|30||||||d|
Populus alba|White Poplar|c|20|12|3|3|||d|1
Populus angustifolia|Narrowleaf Cottonwood|c|30||||||d|1
Populus balsamifera|Balsam Poplar|c|30|8|||||d|1
Populus ciliata|Himalayan Poplar|c|20||||||d|
Populus deltoides|Eastern Cottonwood|c|30|20|3|4|5|6|d|2
Populus deltoides monilifera|Plains Cottonwood|c|30||4|5|||d|1
Populus deltoides wislizenii|Rio Grande Cottonwood|c|30||4|4|||d|2
Populus euphratica||c|15||||||d|
Populus fremontii|Cottonwood|c|25||3|4|||d|1
Populus grandidentata|Canadian Aspen|c|20||3|3|||d|1
Populus heterophylla|Swamp Cottonwood|c|25||3|3|||d|
Populus hybrids|Hybrid poplar|c|50|30||||||3
Populus maximowiczii|Doronoki|c|30|8|5|6|||d|
Populus nigra|Black Poplar|c|30|20|4|4|||d|1
Populus pseudosimonii||c|20||4|5|||d|1
Populus sieboldii|Japanese Aspen|c|20||||||d|1
Populus simonii|Simon poplar|c|30||4|6|||d|1
Populus tremula|Aspen Poplar|c|18|10|2|3|||d|1
Populus tremuloides|American Aspen - Poplar|c|20|10|4|4|||d|1
Populus trichocarpa|Western Balsam Poplar|c|40|12|4|5|||d|1
Populus x canadensis|Canadian Poplar|c|40|12|||||d|
Populus x canescens|Grey Poplar|c|30|15|2|3|||d|
Populus x jackii|Balm Of Gilead|c|30|12|4|4|||d|
Poraqueiba sericea|Umari|c|20|18|||||e|4
Porophyllum gracile|Deerweed or slender pore-leaf|h|0.4|||||||1
Porteresia coarctata|Wild rice. Uri. Tropical wild rice|h|2|0.1||||||3
Portulaca grandiflora|Rose Moss|h|0.2|0.2|6|7|7|8||2
Portulaca oleracea|Green Purslane|h|0.3|0.3|6|9|7|9||4
Portulaca oleracea sativa|Golden Purslane|h|0.3|0.3|6|7|7|8||4
Portulaca retusa|Little hogweed|h|0.2||6|9||||2
Potamogeton cheesemanii||h||||||||1
Potamogeton crispus|Curly Pondweed|h|||5|10||||2
Potamogeton cristatus||h|||5|9||||1
Potamogeton distinctus||h|||5|10||||1
Potamogeton natans|Broad-Leaved Pondweed|h|1||5|9||||3
Potamogeton oxyphyllus||h|||7|10||||2
Potamogeton pectinatus|Fennel-Leaved Pondweed|h|||5|9||||3
Potamogeton suboblongus||h||||||||1
Potentilla anserina|Silverweed|h|0.3|1|6|8||||3
Potentilla bicolor||h|1||7|9||||1
Potentilla chinensis|Chinese Cinquefoil|h|0.6||5|10||||1
Potentilla cryptotaeniae||h|1||7|9||||
Potentilla discolor||h|0.3||5|9||||2
Potentilla egedei|Pacific Silverweed|h|0.5|||||||2
Potentilla erecta|Tormentil|h|0.3|0.2|6|9||||1
Potentilla fragarioides||h|0.3||5|6||||1
Potentilla fruticosa|Shrubby Cinquefoil|s|1.2|1.2|6|7|||d|1
Potentilla glandulosa|Gland Cinquefoil|h|0.6||6|8||||1
Potentilla hippiana|Woolly Cinquefoil|h|0.6||7|8||||
Potentilla kleiniana||h|0.3||5|9|5|9||1
Potentilla multifida||h|0.3||7|8||||2
Potentilla nepalensis|Nepal Cinquefoil|h|0.6|0.6|7|8||||2
Potentilla norvegica|Norwegian Cinquefoil|h|0.3||6|9||||
Potentilla palustris|Marsh Cinquefoil|h|0.5|1.5|5|8||||1
Potentilla recta|Rough-Fruited Cinquefoil|h|0.6|0.6|6|7||||2
Potentilla reptans|Cinquefoil|h|1|1|6|9||||1
Potentilla rupestris|Rock Cinquefoil|h|0.5|0.5|5|6||||1
Potentilla simplex|Old Field Cinquefoil|h|0.1|0.5|6|8||||
Potentilla supina||h|0.3|||||||1
Pourouma cecropiifolia|Amazon Grape|c|15|7|||||e|4
Pouteria altissima|Abam|c|35|20||||||
Pouteria caimito|Abiu|c|15|15|||||e|4
Pouteria campechiana|Canistel|c|15|15|||||e|4
Pouteria guianensis|Asepoko.|c|25|20|||||e|2
Pouteria pierrei|Aningeria|c|30|20|||||d|2
Pouteria sapota|Sapote|c|25|25|||||e|4
Prangos pabularia||h|1|||||||1
Pratia angulata||h|||7|8|||e|2
Prenanthes altissimus|Rattlesnake Root|h|1.8|||||||
Primula auricula||h|0.2|0.2|4|5||||
Primula denticulata|Drumstick Primula|h|0.3|0.2|5|6||||2
Primula elatior|Oxlip|h|0.3|0.2|4|5||||2
Primula involucrata||h|0.3|0.2|7|8||||
Primula macrophylla||h|0.3|0.2|7|8||||
Primula parryi|Parry's primrose|h|0.3||7|8||||
Primula pauciflora|Dark-Throated Shootingstar|h|0.5|||||||1
Primula reticulata||h|0.4||7|8||||
Primula sieboldii||h|0.2|0.2|5|5||||1
Primula tetrandra|Alpine Shootingstar|h|0.2|||||||1
Primula veris|Cowslip|h|0.3|0.2|4|5||||3
Primula vulgaris|Primrose|h|0.3|0.3|12|5||||3
Pringlea antiscorbutica||h||||||||2
Prinsepia sinensis|Cherry prinsepia|s|1.8||4|5|8|9|d|2
Prinsepia uniflora|Rui Ren|s|1.8|3|4|5|7|9|d|2
Prinsepia utilis|Cherry prinsepia|s|3.5|3|2|2|6|6|d|4
Proboscidea fragrans|Sweet Unicorn Plant|h|0.6|0.3|7|9||||2
Proboscidea louisianica|Unicorn Plant|h|1||7|9||||2
Prosopis africana|Pau Carvão. Mesquite. Iron tree|c|10|6|||||d|2
Prosopis alba|White carob tree|c|10|10|||||d|3
Prosopis chilensis|Chilean algarrobo|c|12|8|||||d|2
Prosopis cineraria|Jandi|u|6.5|5|||||e|3
Prosopis glandulosa|Honeypod mesquite. Glandular mesquite|u|7|7|||||d|3
Prosopis juliflora|Mesquite|c|10|12|||||e|3
Prosopis pallida|Algaroba|c|12|10|||||d|2
Prosopis pubescens|Screw Bean|u|6|||||||2
Prosopis tamarugo|Tamarugo|c|12|10|||||d|1
Prostanthera cineolifera||s|1.8||||||e|
Prostanthera rotundifolia|Mint Bush|s|4.5|3|5|5|||e|
Protea cynaroides|King Protea|s|2|2|6|8|||e|1
Protea mellifera|Sugar Bush|s|2.5|2.5|9|9|||e|1
Protea repens|Sugar Bush|s|2.5|2.5|6|8|||e|1
Prumnopitys andina|Plum-Fruited Yew|c|15|8|||10|11|e|3
Prumnopitys ferruginea|Miro|c|25||||10|11|e|2
Prumnopitys taxifolia|Matai|c|25||||10|11|e|2
Prunella grandiflora||h|0.2|0.5|7|9|||e|2
Prunella vulgaris|Self-Heal|h|0.2|0.3|7|9||||2
Prunus africana|Pygeum|c|18|18|||||e|
Prunus alabamensis|Alabama Cherry|u|8||5|6|9|10|d|2
Prunus alleghaniensis|Allegheny Plum|u|3.5||4|4|8|8|d|3
Prunus americana|American Plum|u|6||4|4|8|8|d|3
Prunus americana lanata||c|10||4|4|8|8|d|3
Prunus andersonii|Desert Peach|s|1.8||||||d|2
Prunus angustifolia|Chickasaw Plum|u|3||4|4|6|7|d|3
Prunus angustifolia watsonii|Sand Plum|s|3||4|5|||d|4
Prunus apetala|Clove Cherry|s|7||5|5|||d|2
Prunus arabica||s|||5|5|||d|2
Prunus armeniaca|Apricot|u|9|6|3|4|7|9|d|4
Prunus armeniaca mandschurica|Manchurian apricot|u|6|4|||||d|4
Prunus avium|Wild Cherry|c|18|7|4|5|7|8|d|4
Prunus besseriana|Dwarf Almond|u|||||||d|2
Prunus besseyi|Western Sand Cherry|s|1.2||5|5|||d|4
Prunus bifrons||s|1.8||||||d|2
Prunus bokharensis|Bokhara Plum|u|||||||d|2
Prunus brigantina|Briançon Apricot|u|6||5|5|8|9|d|4
Prunus buergeriana||u|9||4|5|8|10|d|2
Prunus campanulata|Taiwan Cherry|u|7|7|4|5|7|8|d|2
Prunus canescens|Greyleaf Cherry|s|3||4|5|||d|3
Prunus capsica||u|||||||d|2
Prunus caroliniana|American Cherry Laurel|s|12||4|5|10|10|e|2
Prunus cerasifera|Cherry Plum|u|9|9|3|3|8|9|d|4
Prunus cerasifera divaricata||c|10||4|5|||d|4
Prunus cerasoides|Wild Himalayan Cherry|c|30||4|4|||d|2
Prunus cerasus|Sour Cherry|u|6||5|5|7|7|d|1
Prunus cerasus austera|Morello Cherry|u|9||5|5|7|7|d|3
Prunus cerasus caproniana|Kentish Red Cherry|u|9||5|5|7|7|d|3
Prunus cerasus frutescens|Bush Sour Cherry|u|1||5|5|7|7|d|3
Prunus cerasus marasca|Maraschino Cherry|u|8||5|5|7|7|d|3
Prunus cocomilia||s|5||4|4|||d|2
Prunus consociiflora|Chinese Wild Peach|u|6||3|5|||d|4
Prunus cornuta|Himalayan Bird Cherry|c|15||5|5|7|10|d|2
Prunus cortapico||s|||||||e|2
Prunus davidiana|Chinese Wild Peach|u|9|9|3|5|8|9|d|2
Prunus dawyckensis|Dawyck Cherry|u|9||||||d|3
Prunus dielsiana||s|6||4|4|6|7|d|2
Prunus domestica|Plum|c|12|10|4|4|7|11|d|5
Prunus domestica italica|Gages|u|5|4|||||d|5
Prunus dulcis|Almond|u|6|6|3|4|10|10|d|4
Prunus emarginata|Bitter Cherry|u|5||5|5|7|8|d|2
Prunus fasciculata|Desert Almond|s|3||5|5|||d|2
Prunus fenzliana||s|1.5||4|4|||d|2
Prunus fremontii|Desert Apricot|s|2.5|||||||2
Prunus fruticosa|Mongolian Cherry|s|1||5|5|7|8|d|3
Prunus glandulosa|Korean Cherry|s|1|1|4|5|7|8|d|2
Prunus gracilis|Sour Plum|s|1.2||4|4|7|8|d|2
Prunus grayana|Japanese Bird Cherry|u|9||6|6|8|9|d|2
Prunus gymnodonta||u|||||||d|2
Prunus hortulana|Hog Plum|u|9||4|5|9|10|d|3
Prunus humilis|Bush Cherry|s|1.5||4|5|7|10|d|3
Prunus ilicifolia|Holly-Leaved Cherry|s|4||7|7|11|12|e|2
Prunus incana||s|2|2|4|6|||d|2
Prunus incisa|Fuji Cherry|s|6|6|3|4|||d|3
Prunus insititia|Damson|u|6|5|4|4|10|10|d|5
Prunus iranica||u|||||||d|2
Prunus jamasakura|Yamazakura|c|18|10|4|4|||d|2
Prunus japonica|Korean Cherry|s|1.5|1.5|5|5|7|9|e|3
Prunus japonica nakai|Japanese Plum|s|0.5||5|5|7|8|e|3
Prunus jenkinsii||c|15||9|10|12|3|d|2
Prunus kansuensis||s|6||1|2|7|9|d|2
Prunus korshinskyi||s|3.5||||||d|2
Prunus lannesiana|Oshima Cherry|u|||||||d|2
Prunus laurocerasus|Cherry Laurel|s|6|10|4|6|9|9|e|4
Prunus lusitanica|Portugal Laurel|s|6|6|6|6|||e|3
Prunus lyonii|Catalina Island Cherry|c|10||4|5|||e|2
Prunus mahaleb|Mahaleb Cherry|u|9|9|4|5|||d|3
Prunus mandshurica|Manchurian Apricot|c|15||3|3|||d|3
Prunus maritima|Beach Plum|s|2.5||5|5|||d|4
Prunus maximowiczii|Miyama Cherry|u|7.5||5|5|8|8|d|2
Prunus media||u|||||||d|2
Prunus mexicana|Mexican Plum|c|12||4|5|9|9|d|2
Prunus microcarpa||s|||4|4|||d|2
Prunus mira|Smoothpit Peach|c|10||3|4|8|9|d|2
Prunus mume|Japanese Apricot|u|9|6|4|4|7|8|d|3
Prunus munsoniana|Wild Goose Plum|u|8||4|4|8|8|d|3
Prunus napaulensis||c|20||5|5|8|8|d|2
Prunus nigra|Canadian Plum|u|9||4|4|8|9|d|4
Prunus nipponica|Japanese Alpine Cherry|s|5||5|5|||d|2
Prunus orthosepala|Hybrid plum|s|6||5|5|||d|3
Prunus padus|Bird Cherry|c|15|8|5|5|7|8|d|3
Prunus pedunculata||s|2||5|6|7|8|d|2
Prunus pensylvanica|Pin Cherry|c|12|8|4|5|8|8|d|2
Prunus persica|Peach|u|6|6|4|4|7|8|d|5
Prunus persica nucipersica|Nectarine|u|6|6|4|4|7|8|d|4
Prunus pilosiuscula||u|9||4|5|7|8|d|2
Prunus prostrata|Mountain Cherry|s|1||4|4|||d|2
Prunus pseudocerasus|Cambridge Cherry|s|3.5||3|3|6|8|d|4
Prunus pumila|Dwarf American Cherry|s|0.6|1|5|5|8|8|d|4
Prunus pumila besseyi|Sand cherry|s|2|1.5|||||d|4
Prunus pumila susquehanae|Dwarf American Cherry|s|0.6|1|5|5|||d|4
Prunus rivularis|Creek Plum|s|2.5||4|5|||d|2
Prunus rufa|Himalayan Cherry|u|6||5|5|||d|2
Prunus salicifolia|Capulin Cherry|c|25||5|6|||d|3
Prunus salicina|Japanese Plum|u|4|3|4|4|7|8|d|2
Prunus sargentii|Sargent Cherry|c|10|15|4|4|||d|2
Prunus serotina|Rum Cherry - Wild Cherry|c|18|8|5|6|9|9|d|4
Prunus serrula|Birch Bark Cherry|c|10|10|4|5|7|9|d|2
Prunus serrulata|Yamazakura|u|5||4|4|6|8|d|2
Prunus sibirica|Siberian Apricot|s|3||3|3|7|8|d|3
Prunus simonii|Apricot Plum|u|6||3|4|7|8|d|3
Prunus sogdiana||u|7||4|4|8|8|d|4
Prunus spinosa|Sloe - Blackthorn|s|3||3|4|10|10|d|3
Prunus ssiori|Japanese Bird Cherry|c|23||6|6|||d|2
Prunus subcordata|Pacific Plum|u|7.5||4|4|8|9|d|3
Prunus subhirtella|Rosebud Cherry|u|8|8|11|4|||d|2
Prunus takesimensis||u|||3|4|||d|3
Prunus tangutica||s|3||3|3|7|8|d|2
Prunus tenella|Dwarf Russian Almond|s|0.8|1.5|4|4|7|8|d|3
Prunus tomentosa|Nanking Cherry|s|1.5|2|3|4|7|7|d|3
Prunus triloba|Flowering Almond|s|4|4|3|4|6|8|d|2
Prunus triloba simplex|Flowering Almond|s|4.5||3|4|||d|2
Prunus umbellata|Black Sloe|u|6||4|5|7|9|d|2
Prunus undulata||s|12||8|10|12|3|e|2
Prunus ursina||s|||||||d|2
Prunus ussuriensis||s|2.5||4|5|7|9|d|2
Prunus virens|Wild Cherry|u|8||||||d|2
Prunus virginiana|Chokecherry|s|3.6||5|5|8|8|d|3
Prunus virginiana demissa|Western Chokecherry|s|3.6||5|5|8|8|d|3
Prunus virginiana melanocarpa|Rocky Mountain Chokecherry|s|3.6||5|5|8|8|d|3
Prunus x cistena|Purple-Leaf Sand Cherry|s|2|2|5|6|||d|2
Prunus x dasycarpa|Black Apricot|u|4.5||3|3|8|8|d|3
Prunus x eminens||s|3||||||d|2
Prunus x fontanesiana||u|||||||d|2
Prunus x gondouinii|Duke Cherry|u|6||4|5|||d|2
Prunus x jacquemontii|Dwarf Bush cherry|s|1.5|1.5|||||d|3
Prunus x sultana||u|||||||d|3
Prunus x utahensis||s|1.5||||||d|2
Prunus x yedoensis|Tokyo Cherry|u|9|10|4|5|||d|2
Pseudocydonia sinensis|Chinese Quince|u|6|6|4|5|10|10|d|2
Pseudognaphalium obtusifolium|White Balsam|h|0.5||9|10||||
Pseudolarix amabilis|Golden Larch|c|40||||||d|
Pseudopanax arboreus|Puahou|u|6|4|7|7|||e|1
Pseudopanax edgerleyi||s|||||||e|
Pseudosasa amabilis|Tonkin Bamboo|s|6||||||e|
Pseudosasa japonica|Metake - Bamboo|s|4.5|3|||||e|2
Pseudotsuga menziesii|Douglas Fir|c|75|20|3|5|||e|2
Pseudowintera axillaris|Heropito|s|7.5|7.5|5|6|||e|
Psidium cattleianum|Strawberry Guava|s|6||5|5|||e|3
Psidium cattleianum littorale|Yellow Strawberry Guava|s|6||5|5|||e|3
Psidium guajava|Guava|c|10|10|||||e|5
Psophocarpus tetragonolobus|Winged Bean|h|2|||||||3
Psoralea argophylla|Silverleaf Scurf Pea|h|0.6|||||||2
Psoralea californica|California Indian breadroot|h|0.2|||||||2
Psoralea canescens|Buckroot|h||||||||2
Psoralea castorea|Beaver Indian breadroot|h|0.1|||||||4
Psoralea corylifolia|Bu Gu Zhi|h|0.6||7|8|9|10||1
Psoralea cuspidata|Indian Breadroot|h|0.6|||||||2
Psoralea esculenta|Breadroot|h|0.3||5|7||||5
Psoralea glandulosa|Culen|s|3||5|9|||d|3
Psoralea hypogaea|Small Indian Breadroot|h|0.1|||||||4
Psoralea lanceolata|Lemon scurfpea|h|0.6|||||||2
Psoralea macrostachya|Large Leather Root|h|1||7|8||||2
Psoralea mephitica||h||||||||2
Psoralea orbicularis|Roundleaf Leather Root|h|0.1|0.6||||||1
Psoralea pedunculata|Sampson's Snakeroot|h|1|||||||
Psoralea subacaulis|Whiterim scurfpea|h|0.2|||||||2
Psoralea tenuiflora|Slender Scurfy Pea|h|1|||||||2
Psoralidium tenuiflorum|Slender Scurfy Pea|h|1|||||||2
Psorothamnus emoryi|Emory’s dyebush|s|0.6|||||||
Psorothamnus polydenius|Nevada smokebush|s|1|||||||1
Psychotria loniceroides||s|3|||||||
Ptaeroxylon obliquum|Sneezewood|s|20|15|||||d|
Ptelea baldwinii|Common hoptree|s|6||4|5|||d|1
Ptelea trifoliata|Hop Tree|u|6|6|6|7|10|11|d|2
Ptelea trifoliata mollis|Hop Tree|u|6||6|7|10|11|d|2
Pteridium aquilinum|Bracken|h|1.2|2||||||2
Pteridium aquilinum esculentum|Bracken|h|1.2|||||||2
Pterocarpus angolensis|Ambila|c|25|25|||||d|
Pterocarpus dalbergioides|Andaman padauk|c|35|25|||||d|2
Pterocarpus erinaceus|African Kino|c|20|20|||||d|
Pterocarpus indicus|Amboyna|c|30|30|||||d|2
Pterocarpus soyauxii|African Coralwood|c|30|25|||||d|2
Pterocarya fraxinifolia|Caucasian Wingnut|c|30|20|6|6|10|12|d|1
Pterocarya rhoifolia|Japanese Wingnut|c|30||6|6|10|12|d|1
Pterocarya stenoptera|Chinese wingnut|c|20|15|6|6|||d|
Pteroceltis tatarinowii||c|10||3|5|||d|
Pterodon emarginatus|Faveiro|c|12|12|||||d|
Pterospora andromedea|Woodland Pinedrops|h||||||||1
Pterostyrax corymbosa|Epaulette Tree|c|12||6|7|||d|1
Ptiloria exigua||h||||||||
Ptychopetalum olacoides|Muira Puama|u|5|5|||||e|
Ptychopetalum uncinatum|Muira Puama|u|5|5|||||e|
Puccinellia distans|Sweet Grass|h|0.6||6|7||||1
Pueraria montana|Kudzu Vine|l|10|0.3|||||d|4
Pueraria montana chinensis|Mealy Kudzu|l|2|||||||
Pueraria montana lobata|Kudzu Vine|l|10||9|10||||4
Pueraria phaseoloides|Tropical Kudzu|l||||||||2
Pueraria pseudohirsuta|Tropical kudzu|l||||||||3
Pueraria tuberosa||l|1|||||||2
Pugionium cornutum||h||||||||1
Pulicaria dysenterica|Fleabane|h|0.6|0.6|8|9||||
Pulicaria odora||h||||||||1
Pulmonaria officinalis|Lungwort|h|0.3|0.3|3|5|||e|2
Pulmonaria saccharata|Jerusalem Sage|h|0.3|0.6|5|5|||e|1
Pulsatilla cernua||h|0.2||4|5||||1
Pulsatilla chinensis|Bai Tou Weng|h|0.3||3|5||||
Pulsatilla dahurica||h|0.3||5|6||||
Pulsatilla koreana|Korean Pasque Flower|h|0.3||5|5||||
Pulsatilla patens|Pasque Flower|h|0.5||3|5||||
Pulsatilla pratensis|Pasque Flower|h|0.5|0.3|5|6||||
Pulsatilla vulgaris|Pasque Flower|h|0.2|0.3|4|5||||
Punica granatum|Pomegranate|u|5|8|6|9|||d|4
Puya chilensis||h|2|2|7|7|||e|1
Pycnanthemum albescens|Whiteleaf Mountain Mint|h|0.5|||||||
Pycnanthemum flexuosum|Mountain Mint|h|1|0.5|8|9||||1
Pycnanthemum incanum|Hoary Mountain Mint|h|1||7|9||||1
Pycnanthemum muticum|Cluster Mountain Mint|h|1|0.5|8|9||||1
Pycnanthemum pilosum|Mountain Mint|h|1.5|0.6|8|9||||2
Pycnanthemum virginianum|Virginia Mountain Mint|h|1||8|9||||2
Pycnanthus angolensis|African Nutmeg|c|30|20|||||e|2
Pyracantha 'Wateri'||s|2.5|2.5|6|7|||e|
Pyracantha angustifolia|Narrowleaf firethorn|s|3|3|6|7|10|11|e|1
Pyracantha coccinea|Firethorn|s|4|4|6|6|||e|1
Pyracantha crenato-serrata||s|5||6|7|9|12|e|1
Pyracantha crenulata|Nepalese White Thorn|s|6||5|7|||e|1
Pyracantha koidzumii|Formosa firethorn|s|4||5|7|9|11|e|1
Pyracantha rogersiana||s|3|3|6|6|||e|
Pyrocydonia danielii||u|5||||||d|2
Pyrola asarifolia|Bog Wintergreen|h|0.3|0.2|6|7|||e|
Pyrola chlorantha|Green-Flowered Wintergreen|h|0.3|0.3|6|7|||e|
Pyrola elliptica|Waxflower Shinleaf|h|0.2|0.3|6|7|||e|
Pyrola minor|Wintergreen|h|0.1|0.3|6|8|||e|1
Pyrola rotundifolia|Round-Leaved Wintergreen|h|0.3|0.3|6|9|||e|
Pyronia veitchii||s|5||5|5|10|10|d|3
Pyrrhopappus carolinianus|Carolina False Dandelion|h|0.9|||||||1
Pyrularia edulis||u|5||12|4|8|11|d|2
Pyrularia pubera|Oil Nut|s|3.5||5|6|||d|1
Pyrus acidula||u|||||||d|1
Pyrus amygdaliformis||c|10|8|5|5|||d|2
Pyrus autumnalis||u|||||||d|1
Pyrus balsanae||c|15||||||d|3
Pyrus betulaefolia|Birch-Leaved Pear|u|7.5||4|4|||d|2
Pyrus bretschneideri|Chinese white pear|u|6||5|5|9|10|d|4
Pyrus calleryana|Callery Pear|c|15|15|5|5|9|10|d|2
Pyrus calleryana dimorphophylla||u|||||||d|2
Pyrus communis|Wild Pear|c|13||4|5|10|12|d|2
Pyrus communis sativa|Pear|u|5||4|5|||d|5
Pyrus cordata|Plymouth Pear|u|||4|5|||d|2
Pyrus elaeagnifolia||c|10|10|4|4|||d|2
Pyrus elaeagnifolia kotschyana||u|||4|4|||d|2
Pyrus faurei||u|||||||d|3
Pyrus glabra||u|||||||d|2
Pyrus macrostipes||u|||||||d|1
Pyrus maximowicziana||u|||||||d|1
Pyrus nivalis|Snow Pear|c|10||4|4|||d|2
Pyrus pashia|Indian Wild Pear|u|9||4|4|||d|3
Pyrus persica||u|6||||||d|2
Pyrus phaeocarpa||u|7||5|5|8|10|d|2
Pyrus prematura||u|||||||d|1
Pyrus pyraster||u|7|5.5|||9|9|d|3
Pyrus pyrifolia|Sand Pear|c|10||4|4|9|9|d|4
Pyrus pyrifolia culta|Asian Pear|c|10||4|4|||d|4
Pyrus regellii||u|9||||||d|2
Pyrus salicifolia|Willow-Leaved Pear|u|7.5|4|4|4|9|10|d|2
Pyrus serrulata||c|10||5|5|9|10|d|1
Pyrus sohayakiensis||u|||||||d|1
Pyrus syriaca||c|10||4|4|||d|2
Pyrus turcomanica||c|15||||||d|3
Pyrus ussuriensis|Harbin Pear|c|15||4|4|9|10|d|4
Pyrus ussuriensis ovoidea||c|15||4|4|9|10|d|3
Pyrus x lecontei|Le Conte Pear|u|8||||||d|3
Pyrus x salvifolia||c|10||4|4|||d|1
Quararibea cordata|South American Sapote|c|20|16|||||d|4
Quassia amara|Bitterwood|s|5|5|||||e|2
Quercus acuta|Japanese Evergreen Oak|c|25||||||e|2
Quercus acutissima|Sawthorn Oak|u|5|15|||||d|2
Quercus agrifolia|Encina|c|15|8|4|5|10|10|e|3
Quercus alba|White Oak|c|20|10|4|5|10|10|d|3
Quercus aliena|Oriental White Oak|c|20|15|4|5|9|10|d|2
Quercus arizonica|Arizona White Oak|u|8|||||||2
Quercus aucheri|Boz-Pirnal Oak|s|5|4|||||e|4
Quercus bicolor|Swamp White Oak|c|25||5|5|10|10|d|4
Quercus brantii|Barro|u|8|8|||||d|3
Quercus cerris|Turkey Oak|c|35|25|5|5|9|9|d|3
Quercus chrysolepis|Live Oak|c|25||||||e|2
Quercus coccifera|Kermes Oak|s|4|4|4|6|||e|3
Quercus coccinea|Scarlet Oak|c|25|15|5|5|10|10|d|2
Quercus dentata|Japanese Emperor Oak|c|20|12|4|5|10|11|d|2
Quercus douglasii|Blue Oak|c|12||5|5|10|10|d|3
Quercus durata|California Scrub Oak|s|4||4|5|||e|2
Quercus ellipsoidalis|Northern Pin Oak|c|20|13|||||d|2
Quercus emoryi|Black Oak|c|12||5|5|9|9|e|3
Quercus engelmannii|Evergreen Oak|c|10||5|5|10|10|e|2
Quercus falcata|Southern Red Oak|c|25||4|5|10|10|d|1
Quercus floribunda||u|||||||e|2
Quercus frainetto|Hungarian Oak|c|30||||||d|4
Quercus fruticosa|Gall Oak|s|2||||||e|3
Quercus gambelii|Shin Oak|s|4.5||5|5|10|10|d|3
Quercus garryana|Oregon White Oak|c|18|10|5|5|10|10|d|2
Quercus glauca|Ring-cup oak|c|15||4|5|10|11|e|3
Quercus grisea|Gray Oak|u|6|||||||2
Quercus hispanica||c|20|13|||||d|3
Quercus hypoleucoides|Silverleaf Oak|u|8|||||||1
Quercus ilex|Holly Oak|c|25|20|5|6|9|10|e|5
Quercus ilex ballota|Holm Oak|c|25|20|5|6|9|10|e|5
Quercus imbricaria|Shingle Oak|c|20|15|4|5|10|10|d|2
Quercus infectoria|Aleppo Oak|s|1.8||||||e|2
Quercus insignis|Chicalaba|c|22|18|||||d|1
Quercus ithaburensis macrolepis|Valonia Oak|c|15|13|||||d|4
Quercus kelloggii|Californian Black Oak|c|25||5|5|10|10|d|3
Quercus laevis|American Turkey Oak|c|12||||||d|2
Quercus lamellosa|Bull Oak|c|35||||||e|3
Quercus leucotrichophora||c|25||||||e|2
Quercus libani|Lebanon Oak|u|8||||||d|2
Quercus lineata||u|||||||e|2
Quercus lobata|Californian White Oak|c|30||||||d|2
Quercus lyrata|Overcup Oak|c|30||4|4|10|10|d|3
Quercus macrocarpa|Burr Oak|c|15|8|5|5|10|10|d|3
Quercus marilandica|Blackjack Oak|c|10|7|4|5|10|10|d|2
Quercus michauxii|Swamp Chestnut Oak|c|30||||||d|2
Quercus mongolica|Mongolian oak|c|30||5|6|10|11|d|2
Quercus mongolica grosseserrata||c|20|15|||||d|2
Quercus muehlenbergii|Yellow Chestnut Oak|c|20|10|5|6|11|11|d|3
Quercus myrsinaefolia||c|15|8|6|6|11|11|e|2
Quercus nigra|Water Oak|c|20|8|4|5|10|10|d|2
Quercus oblongifolia|Mexican Blue Oak|s|8||5|5|||e|3
Quercus palustris|Pin Oak|c|25|8|4|5|10|10|d|3
Quercus petraea|Sessile Oak|c|40|25|4|5|9|10|d|2
Quercus phellos|Willow Oak|c|20|10|4|5|10|10|d|2
Quercus phillyreoides|Black ridge oak|s|9||4|5|10|11|e|3
Quercus prinoides|Dwarf Chinkapin Oak|s|4||4|5|10|10|d|2
Quercus prinus|Rock Chestnut Oak|c|20||5|5|10|10|d|4
Quercus pubescens|Downy Oak|c|20||||||d|2
Quercus pungens|Sandpaper Oak|s|2||4|5|||e|2
Quercus robur|Pedunculate Oak|c|30|30|4|5|9|10|d|4
Quercus rubra|Red Oak|c|25|18|4|5|10|10|d|3
Quercus rugosa|Netleaf Oak|c|20|||||||2
Quercus semecarpifolia||c|30||||||e|2
Quercus serrata|Bao li|c|15||4|5|10|11|d|2
Quercus shumardii|Shumard Oak|c|30||4|5|10|10|d|2
Quercus species||u|||||||d|3
Quercus stellata|Post Oak|c|20||4|5|10|10|d|3
Quercus suber|Cork Oak|c|20|15|5|6|10|10|e|2
Quercus suber occidentalis|Cork Oak|c|18|13|5|6|10|10|e|2
Quercus turbinella|Sonoran Scrub Oak|s|2|||||||1
Quercus undulata|Wavyleaf Oak|s|3||||||d|2
Quercus variabilis|Chinese Cork Oak|c|30||3|4|10|11|d|2
Quercus velutina|Black Oak|c|30|25|4|5|10|10|d|2
Quercus virginiana|Live Oak|c|20||4|4|||e|3
Quercus wislizenii|Live Oak|c|20|30|4|4|10|10|e|3
Quercus x bebbiana||c|15|8|5|5|10|10|d|3
Quercus x hybrid|Burgambel oak|c|30|15|||||d|3
Quercus × schuettei|Schuette's oak|c|18|18|||||d|3
Quillaja saponaria|Soap-Bark Tree|c|18|6|4|5|||e|
Ranunculus acris|Meadow Buttercup|h|1||5|7||||1
Ranunculus aquatilis|Water Crowfoot|h|||5|6||||1
Ranunculus arvensis|Corn Buttercup|h|0.5||6|7||||
Ranunculus bulbosus|Bulbous Buttercup|h|0.3|1|3|6||||1
Ranunculus californicus|California Buttercup|h|0.6||5|7||||1
Ranunculus chinensis|Hui Hui Suan|h|0.6||4|9||||1
Ranunculus ficaria|Lesser Celandine - Pilewort|h|0.2|0.2|3|5||||1
Ranunculus flammula|Lesser Spearwort|h|0.6||5|9||||
Ranunculus hirtus||h|||5|7||||
Ranunculus inamoeus|Graceful Buttercup|h|0.3||5|7||||1
Ranunculus japonicus|Mao Gen|h|0.1|0.3|5|7||||1
Ranunculus kochii||h|0.1||4|6||||1
Ranunculus muricatus|Rough-Seed Buttercup|h|0.3|||||||
Ranunculus nipponicus||h|||5|7||||1
Ranunculus occidentalis|Western Buttercup|h|0.6||5|7||||1
Ranunculus pallasii|Buttercup|h|0.1|0.3|5|7||||1
Ranunculus pennsylvanicus|Pennsylvania Buttercup|h|1||6|8||||1
Ranunculus quelpaertensis||h|0.6||5|7||||1
Ranunculus repens|Creeping Buttercup|h|0.3|1|5|8||||1
Ranunculus reptans|Creeping Spearwort|h|0.2|1|6|8||||1
Ranunculus rivularis||h|||5|7||||
Ranunculus sceleratus|Celery-Leaved Buttercup|h|0.6||5|9||||1
Ranunculus tachreoi||h|1||5|7||||1
Ranunculus ternatus||h|0.3||5|7||||
Raphanus landra|Radish|h|0.8|||||||2
Raphanus maritima|Sea Radish|h|0.8||6|8||||2
Raphanus raphanistrum|Wild Radish|h|1.2|||||||2
Raphanus sativus|Radish|h|0.5|0.2|6|8|7|9||4
Raphanus sativus caudatus|Rat-Tail Radish|h||||||||3
Raphanus sativus niger|Oriental Radish|h|0.5|0.2|6|8|7|9||4
Raphanus sativus oleiformis|Fodder Radish|h|0.5|0.2|6|8|7|9||3
Raphia farinifera|Raffia Palm|c|25|18|||||e|3
Raphia hookeri|Ivory Coast Raffia Palm|c|10|7|||||e|3
Raphia palma-pinus|Thatch palm|c|10|6|||||e|
Raphia vinifera|Wine Raffia Palm. Wine Palm|u|6|4|||||e|3
Ratibida columnifera|Prairie Coneflower|h|0.8||9|9||||1
Rauvolfia serpentina|Rauwolfia|s|1.5|1.5|||||e|
Reaumuria hypericoides||s|0.5||5|8||||
Rehmannia glutinosa|Chinese Foxglove - Di Huang|h|0.3|0.3|4|6||||1
Reichardia picroides|French Scorzonera|h|0.5|0.3|4|8||||5
Reineckia carnea||h|0.1|0.3|4|4|||e|
Reseda lutea|Wild Mignonette|h|0.8|0.5|6|8||||1
Reseda luteola|Weld|h|1.5|0.5|6|8||||
Reseda odorata|Mignonette|h|0.5|0.3|6|10||||
Reseda phyteuma|Rampion mignonette|h|0.3||6|8||||1
Reutealis trisperma|Otaheite Walnut|c|12|12|||||e|
Reynoutria japonica|Japanese knotweed.|h|2|2||||||3
Rhagadiolus stellatus|Endive Daisy|h|0.5|||||||2
Rhagodia candolleana|Coastal Saltbush|s|2|||||||
Rhagodia nutans|Climbing Saltbush|h|0.2|0.5|8|10|9|10|e|2
Rhagodia parabolica|Mealy Saltbush|s|3||||||e|1
Rhagodia spinescens|Spiny Saltbush|s|0.5||||||e|2
Rhamnella franguloides||s|6||5|6|8|10|d|1
Rhamnus alaternus|Italian Buckthorn|s|5|4|4|4|||e|
Rhamnus carolinianus|Indian Cherry|c|12||5|5|9|9|d|2
Rhamnus cathartica|Common Buckthorn|s|6|3|5|6|||d|
Rhamnus croceus|Red Berry|s|4||4|4|9|10|e|2
Rhamnus dahurica|Dahurian Buckthorn|s|7||6|6|||d|1
Rhamnus frangula|Alder Buckthorn|s|5|4|5|6|||d|
Rhamnus globosa|lokao|s|3||4|5|||d|
Rhamnus grandiflora||s|4|4|5|6|||d|2
Rhamnus japonica|Japanese buckthorn|s|3||5|5|||d|1
Rhamnus leptophyllus||s|1.8||5|6|||d|1
Rhamnus lycioides||s|||||||d|
Rhamnus nepalensis||s|1.5|2|||||d|1
Rhamnus persicus||s|1||||||d|2
Rhamnus purpureus||s|||||||d|
Rhamnus purshiana|Cascara Sagrada|c|10|6|5|6|||e|2
Rhamnus saxatilis|Avignon Berry|s|2||5|5|||d|
Rhamnus saxatilis tinctorius|Dyer's Buckthorn|s|2||5|5|||d|
Rhamnus triquetra||s|7||||||e|
Rhamnus utilis|Chinese Buckthorn|s|3||4|6|||d|
Rhamnus virgatus||s|2||||||d|1
Rhaphiolepis indica|Indian Hawthorn|s|1.5|2|5|6|8|9|e|1
Rhaphiolepis umbellata|Japanese Hawthorn|s|2.5|2.5|4|5|9|10|e|1
Rhaponticum scariosum rhaponticum||h|0.8||7|7||||
Rhaponticum uniflorum||h|1|||||||1
Rheum australe|Himalayan Rhubarb|h|3|1.5|6|7||||3
Rheum compactum||h|0.5||7|8||||2
Rheum coreanum||h||||||||
Rheum nobile|Sikkim Rhubarb|h|1.5|1|7|8||||3
Rheum officinale|Chinese Rhubarb|h|2|1.5|6|7||||1
Rheum palmatum|Turkey Rhubarb|h|3|2|6|7||||3
Rheum palmatum tanguticum|Da Huang|h|2|0.8|6|7||||3
Rheum rhaponticum|Rhubarb|h|1.2||6|6||||2
Rheum ribes||h|1.5||6|7||||2
Rheum spiciforme||h|0.3||6|6||||2
Rheum tataricum|Tartarian Rhubarb|h|0.5||5|5||||2
Rheum x cultorum|Rhubarb|h|1.5||6|6||||4
Rheum × hybridum|Garden Rhubarb|h|1.5|1.5|||||d|4
Rhexia virginica|Deer Grass|h|0.3||7|8||||3
Rhinanthus minor|Yellow Rattle|h|0.5||5|8||||
Rhodiola integrifolia|King’s crown|h|0.4|||||||2
Rhodiola rhodantha|Queen's Crown|h|0.4||7|8||||1
Rhodiola rosea|Rose Root|h|0.3|0.3|5|8||||2
Rhodiola tibetica||h|0.3||7|8||||1
Rhododendron 'PJM'||s|3||||||e|
Rhododendron anthopogon||s|0.6|0.6|4|5|||e|1
Rhododendron arboreum||s|12|3|4|5|||e|1
Rhododendron aureum|Rosebay|s|0.5|1|5|5|||e|
Rhododendron campanulatum||s|4.5||4|5|||e|
Rhododendron ferrugineum|Alpenrose|s|1.5||6|6|||e|
Rhododendron griersonianum||s|3||5|6|||e|
Rhododendron indicum|Rhododendron|s|2||6|6|||e|1
Rhododendron japonicum|Japanese azalea|s|2||4|5|||d|1
Rhododendron kaempferi||s|2.5|2.5|5|5|||e|1
Rhododendron lapponicum|Lapland Rosebay|s|1|1|4|5|||e|1
Rhododendron lutescens||s|3|3|3|4|||e|
Rhododendron luteum|Honeysuckle Azalea|s|2.5|2.5|5|5|||d|
Rhododendron maximum|Rosebay Rhododendron|s|3.5||6|7|||e|
Rhododendron molle|Chinese Azalea|s|2.5||5|5|||d|
Rhododendron mucronulatum||s|2.5||4|5|||d|1
Rhododendron periclymenoides|Pink azalea|s|2|2|||||d|1
Rhododendron ponticum|Rhododendron|s|5||5|6|||e|
Rhododendron x praecox||s|1.5|2|4|5|||e|
Rhodomyrtus tomentosa|Ceylon Hill Gooseberry|s|4|3|||||e|4
Rhus ambigua||l|||||||d|
Rhus aromatica|Lemon Sumach|s|1.2|1.5|4|4|9|9|d|4
Rhus chinensis|Chinese Gall|u|6||8|8|10|10|d|2
Rhus copallina|Dwarf Sumach|s|2|2|7|9|10|12|d|4
Rhus coriaria|Elm-Leaved Sumach|s|3||7|8|||d|2
Rhus diversiloba|Western Poison Oak|s|2.5||||||d|
Rhus glabra|Smooth Sumach|s|3|3|7|8|9|11|d|4
Rhus integrifolia|Lemonade Berry|s|2||5|5|||e|2
Rhus microphylla|Desert Sumach|s|2||||||d|2
Rhus ovata|Sugar Bush|s|2||||||e|2
Rhus potaninii||c|12|8|6|6|||d|
Rhus punjabensis||c|12||6|6|||d|3
Rhus punjabensis sinica||c|12||6|6|8|9|d|3
Rhus radicans|Poison Ivy|l|2.5||5|6|||d|
Rhus sempervirens||s|3.5||7|8|9|10|e|2
Rhus succedanea|Wax Tree|u|9|9|7|7|9|11|d|1
Rhus sylvestris||c|10||5|6|||d|
Rhus toxicodendron|Eastern Poison Oak|s|0.6|1|5|6|||d|
Rhus trichocarpa||u|6|6|6|6|||d|
Rhus trilobata|Skunk Bush|s|1.8||4|4|||d|4
Rhus typhina|Stag's Horn Sumach|s|6|6|6|8|10|12|d|4
Rhus vernix|Poison Sumach|s|3||7|7|||d|
Rhus virens|Evergreen sumac|u|3.5|||||||2
Rhus wallichii||u|8||5|5|||d|
Rhus x pulvinata|Northern Hybrid Sumac|s|3|5|7|8|9|11|d|4
Rhynchoryza subulata|Arroz bravo|h|0.3|0.1||||||3
Rhynchosinapis monensis|Isle Of Man Cabbage|h|0.3|||||||2
Rhynchosinapis wrightii|Lundy Cabbage|h|1|0.6|5|6|||e|4
Ribes aciculare||s|1||5|6|7|8|d|3
Ribes alpinum|Alpine Currant|s|1.2|1|4|5|7|8|d|3
Ribes altissimum||s|3||5|5|7|8|d|3
Ribes ambiguum||s|0.6||5|5|7|8|d|2
Ribes americanum|American Blackcurrant|s|1.8||4|6|||d|2
Ribes aureum|Golden Currant|s|2.4||4|4|7|8|d|4
Ribes bracteosum|Stink Currant|s|2.5||5|5|||d|2
Ribes burejense|Bureja gooseberry|s|1||4|4|7|10|d|4
Ribes californicum|Hillside Gooseberry|s|||||||d|2
Ribes cereum|Wax Currant|s|1.8||4|4|9|9|d|2
Ribes curvatum|Granite gooseberry|s|1||||||d|3
Ribes cynosbati|Dogberry|s|1.5||4|4|||d|3
Ribes diacanthum|Siberian currant|s|1.8||5|5|7|8|d|2
Ribes distans||s|0.6||5|6|||d|2
Ribes divaricatum|Coastal Black Gooseberry|s|2.7||4|4|7|8|d|4
Ribes fasciculatum||s|1.5||4|4|9|10|d|1
Ribes fragrans||s|0.6||||||d|3
Ribes gayanum||s|1.5||6|6|||e|3
Ribes glaciale||s|3||4|6|7|8|d|2
Ribes glandulosum|Skunk Currant|s|0.4|1|||||d|2
Ribes griffithii||s|2.5||5|6|8|9|d|2
Ribes himalense||s|2||4|6|8|9|d|3
Ribes hirtellum|Currant-Gooseberry|s|1||4|4|||d|3
Ribes horridum||s|1.5||5|6|7|8|d|3
Ribes hudsonianum|Hudson Bay Currant|s|1||5|5|7|8|d|2
Ribes inebrians|Whisky Currant|s|2||5|5|||d|2
Ribes inerme|Whitestem Gooseberry|s|2||||||d|2
Ribes irriguum|Idaho Gooseberry|s|3||||||d|2
Ribes janczewskii||s|||||||d|3
Ribes japonicum||s|||||||d|2
Ribes lacustre|Prickly Blackcurrant|s|1.5||4|5|||d|3
Ribes latifolium||s|2||5|6|7|8|d|2
Ribes laurifolium||s|1|1.5|2|4|10|12|e|2
Ribes laxiflorum|White-Flowered Currant|s|0.3||||||d|2
Ribes leptanthum|Trumpet Gooseberry|s|1||5|5|||d|2
Ribes lobbii|Gummy Gooseberry|s|1.8||4|5|||d|1
Ribes longiracemosum||s|3.5||4|5|7|8|d|3
Ribes luridum||s|1||6|6|8|9|d|2
Ribes magellanicum||s|4||||||d|2
Ribes malvaceum|Chaparral Currant|s|1.5|||||||2
Ribes mandschuricum||s|3||4|6|7|8|d|2
Ribes maximowiczii||s|2.7||5|6|8|8|d|4
Ribes maximowiczii floribundum||s|2.7||5|6|8|8|d|4
Ribes menziesii|Canyon Gooseberry|s|1.8||||||d|2
Ribes mescalerium|Mescalero Currant|s|1.5|||||||2
Ribes meyeri||s|1.5||5|6|7|8|d|3
Ribes missouriense|Missouri Gooseberry|s|2||6|6|||d|3
Ribes montigenum|Gooseberry-Currant|s|0.8||6|6|7|10|d|3
Ribes multiflorum|Manyflower currant|s|2||4|5|||d|2
Ribes nigrum|Blackcurrant|s|1.8||4|5|7|8|d|5
Ribes niveum|Slender Branched Gooseberry|s|2.7||4|4|||d|2
Ribes odoratum|Buffalo Currant|s|2.5|2.5|4|4|7|8|d|4
Ribes orientale||s|1.8||4|5|||d|2
Ribes oxyacanthoides|American Mountain Gooseberry|s|1.5||||||d|3
Ribes palczewskii||s|1.5||5|6|8|9|d|3
Ribes petiolare|Wetern Blackcurrant|s|1.5||||||d|3
Ribes petraeum|Rock Red Currant|s|1.8||||||d|3
Ribes petraeum biebersteinii||s|1.5||4|4|||d|3
Ribes pinetorum|Orange Gooseberry|s|||5|5|||d|3
Ribes procumbens|Trailing red currant|s|0.2|1|5|6|7|8|d|4
Ribes punctatum||s|||4|5|||e|3
Ribes quercetorum|Oak Gooseberry|s|1|||||||2
Ribes roezlii|Sierra Gooseberry|s|1.5||||||d|2
Ribes rotundifolium|Appalachian Gooseberry|s|1||||||d|3
Ribes rubrum|Red Currant|s|1.2||4|5|7|8|d|4
Ribes sachalinense||s|1||||||d|3
Ribes sanguineum|Flowering Currant|s|2.5|2.5|4|5|8|10|d|2
Ribes sanguineum glutinosum|Flowering Currant|s|2.7||4|5|8|10|d|2
Ribes sativum|Redcurrant|s|1||||||d|3
Ribes setosum|Missouri Gooseberry|s|1||||||d|2
Ribes sinanense||s|||||||d|2
Ribes speciosum|Fuchsia-flowered Gooseberry|s|2|||||||1
Ribes spicatum|Nordic Currant|s|2||||||d|2
Ribes stenocarpum||s|2||5|6|7|8|d|2
Ribes triste|American Red Currant|s|0.5||||||d|3
Ribes ussuriense||s|||||||d|2
Ribes uva-crispa|Gooseberry|s|1.2|1|3|5|7|9|d|5
Ribes valdivianum||s|3.5||||||d|2
Ribes velutinum|Desert Gooseberry|s|1.2|||||||2
Ribes viburnifolium|Evergreen Currant|s|2||4|4|||e|2
Ribes viscosissimum|Sticky Currant|s|1||||||d|2
Ribes warszewiczii|Downy currant|s|1.5||4|5|||d|4
Ribes wolfii|Wolf’s currant|s|2|||||||2
Ribes x culverwellii|Jostaberry|s|1.8||4|5|8|9|d|5
Ribes x holosericeum||s|1.5||||||d|2
Ribes x houghtonianum||s|2||||||d|2
Ribes x robustum||s|||||||d|2
Ricinodendron heudelotii|Manketti nut|c|40|25|||||d|3
Ricinus communis|Castor-Oil Plant|s|1.5|1|7|9|||e|1
Ripogonum scandens|Supple Jack|l|10||||||e|2
Robinia fertilis|Bristly Locust|s|2||5|6|||d|
Robinia flava||u|||||||d|1
Robinia hispida|Bristly locust|s|3.5|2|||||d|
Robinia luxurians|New Mexico locust|u|8||7|8|||d|1
Robinia neomexicana|New Mexico Locust|u|2||7|8|||d|1
Robinia pseudoacacia|Black Locust|c|25|15|6|6|11|3|d|3
Robinia viscosa|Clammy Locust|c|13||5|6|||d|
Rodgersia podophylla||h|1.3|2|6|7||||1
Rohdea japonica||h|0.3||1|4|||e|
Romanzoffia suksdorfii|California mistmaiden|h|0.3||4|4||||1
Romanzoffia unalaschkensis||h|0.3||5|5||||1
Romulea bulbocodium||t|0.2|0.1|5|5||||1
Rorippa amphibia|Great Yellow Cress|h|1.2||6|8||||3
Rorippa globosa|Globe yellowcress|h|0.7||4|11||||1
Rorippa indica||h|0.3|||||||2
Rorippa palustris|Yellow Marsh Cress|h|0.6||6|9||||2
Rosa acicularis|Prickly Rose|s|2.5||5|6|9|9|d|2
Rosa arkansana|Low Prairie Rose|s|1.2||6|7|||d|2
Rosa arkansana suffulta|Prairie Rose|s|||6|7|||d|2
Rosa banksiae|Banksia Rose|s|10|12|5|6|||d|2
Rosa blanda|Labrador Rose|s|2||5|6|||d|2
Rosa californica|California Wild Rose|s|2.5|2|6|7|8|10|d|2
Rosa canina|Dog Rose|s|3|3|6|7|10|12|d|3
Rosa carolina|Pasture Rose|s|1.5||6|6|||d|2
Rosa centifolia|Provence Rose|s|1.5||6|7|8|11|d|2
Rosa chinensis|China Rose|s|6||6|9|||d|1
Rosa coriifolia||s|2||6|6|||d|2
Rosa corymbifera|Dog rose|s|3||6|6|8|10|d|3
Rosa cymosa||s|12||6|7|||d|2
Rosa davurica|Amur rose|s|1.5||6|7|8|9|d|2
Rosa dumalis||s|2||6|7|||d|2
Rosa fedtschenkoana||s|2||6|7|8|9|d|2
Rosa fraxinellaefolia||s|||||||d|2
Rosa gallica|French Rose|s|2|1|6|7|||d|2
Rosa gigantea|Manipur Wild-Tea Rose|s|15||5|6|8|11|d|3
Rosa glauca|Red-Leafed Rose|s|2.5|1.5|6|6|8|10|d|2
Rosa gymnocarpa|Wood Rose|s|3||6|6|||d|2
Rosa hemsleyana||s|||||||d|2
Rosa laevigata|Cherokee Rose|s|6||6|7|8|11|e|2
Rosa laxa||s|2.5||7|7|8|9|d|2
Rosa macrophylla||s|4|3|6|7|8|9|d|2
Rosa majalis|Cinnamon Rose|s|2.7||5|6|8|10|d|2
Rosa manca|Mancos rose|s|||||||d|2
Rosa maracandica||s|||||||d|2
Rosa micrantha|Smallflower sweetbrier|s|1.5||6|7|||d|2
Rosa moschata|Musk Rose|s|10||6|7|9|11|d|2
Rosa moyesii||s|4|3|6|6|8|10|d|2
Rosa multiflora|Japanese Rose|s|5||6|7|8|10|d|2
Rosa nutkana|Nootka Rose|s|2.7||6|7|8|10|d|3
Rosa obtusifolia||s|||6|7|||d|2
Rosa palustris|Swamp rose|s|2|2|||||d|3
Rosa pimpinellifolia|Burnet Rose|s|1|1|5|6|7|9|d|2
Rosa pisocarpa|Cluster Rose|s|2.5||6|7|8|10|d|2
Rosa roxburghii|Sweet Chestnut Rose|s|1.2|1.2|6|6|8|8|d|2
Rosa rubiginosa|Sweet Briar|s|2.5|2.5|6|7|8|10|d|2
Rosa rugosa|Ramanas Rose|s|2|2|6|8|8|10|d|5
Rosa sericea|Himalayan Rose|s|2||5|5|8|10|d|2
Rosa sericea omeiensis|Himalayan Rose|s|3||5|5|||d|2
Rosa sericea pteracantha||s|2.5||5|5|8|10|d|2
Rosa setigera|Prairie rose|s|2.5|2.5|||||d|3
Rosa setipoda||s|2.4||7|7|8|10|d|2
Rosa sherardii|Sherard's downy rose|s|||6|7|||d|2
Rosa sweginzowii|Sweginzow's rose|s|4||6|6|8|9|d|2
Rosa tomentosa|Whitewoolly rose|s|3||6|7|||d|2
Rosa villosa|Apple Rose|s|1.8||6|8|8|10|d|4
Rosa virginiana|Virginia Rose|s|1.5||7|8|9|10|d|2
Rosa webbiana||s|2||6|6|8|10|d|2
Rosa wichuraiana|Memorial Rosa|s|5|5|7|9|10|11|d|2
Rosa woodsii|Western Wild Rose|s|2||6|7|8|10|d|2
Rosa x beanii||s|||6|7|||d|2
Rosa x damascena|Damask Rose|s|1.5||6|7|||d|2
Rosa x odorata|Tea Rose|s|6||6|9|||d|2
Rosmarinus officinalis|Rosemary|s|1.5|1.5|3|10|||e|3
Roupala montana|Roupale|c|15|15|||||d|
Rubia akane|Asian Madder|l|1|||||||1
Rubia chinensis||h|0.1|0.3|5|6||||1
Rubia cordifolia|Indian Madder|l|6|3|7|9||||2
Rubia hexaphylla||h||||||||1
Rubia jesoensis||h|0.6||6|7||||1
Rubia khasiana||h||||||||
Rubia manjith|Indian Madder|l||||||||1
Rubia peregrina|Wild Madder|h|0.1||||||e|
Rubia sikkimensis||l|2|||||||
Rubia tinctorum|Madder|h|1|1|6|6|||e|
Rubus abbrevians|Vermont blackberry|s|||||||d|3
Rubus acaulis|Dwarf Raspberry|h|0.1|0.5||||||3
Rubus acer||s|1.2||||||d|1
Rubus adenophorus||s|2.5||5|6|7|8|d|2
Rubus adenotrichus|Mora Comun|s|2||||||d|2
Rubus affinis||s|3||6|9|7|9|d|2
Rubus alexeterius||s|2||4|5|7|8||2
Rubus allegheniensis|Alleghany Blackberry|s|3||5|7|8|9|d|3
Rubus almus|Mayes Dewberry|s|2|2|||||d|3
Rubus amabilis||s|2||6|7|7|8|d|3
Rubus ampelinus||s|3||7|8|9|11||2
Rubus arcticus|Arctic Bramble|h|0.2|1|6|7|7|8||5
Rubus argutus|Highbush Blackberry|s|2.5||||||d|2
Rubus arizonicus|Arizona Dewberry|s|0.2||||||d|2
Rubus armeniacus|Himalayan blackberry|s|3|||||||4
Rubus australis||l|||6|7|||e|2
Rubus avipes||s|2||||||d|2
Rubus baileyanus|Bailey's dewberry|s|1||||||d|2
Rubus barbatus||s|||||||d|2
Rubus bellobatus|Kittatinny Blackberry|s|2||||||d|2
Rubus biflorus|Himalayan Raspberry|s|3.5|3.5|7|7|8|9|d|3
Rubus bifrons|Himalayan berry|s|1.5||||||d|1
Rubus bloxamii||s|||||||d|2
Rubus buergeri||s|3||7|8|9|10|d|2
Rubus caesius|Dewberry|s|0.2|1|6|9|7|9|d|2
Rubus calycinus|Wild Raspberry|h|1||6|7|8|9||1
Rubus canadensis|American Dewberry|s|2.5||7|7|||d|4
Rubus candicans||s|||||||d|2
Rubus caucasicus||s|||||||d|2
Rubus caudatus||h||||||||2
Rubus chamaemorus|Cloudberry|h|0.3|1|6|8|7|9||4
Rubus chroosepalus||s|0.3|1|6|7|8|9|e|1
Rubus cissoides|Bush Lawyer|l|4||6|8|||d|2
Rubus cockburnianus||s|3|3|6|7|8|9|d|1
Rubus corchorifolius|Fingerberry|s|2.5||6|6|7|8|d|3
Rubus coreanus|Korean Bramble|s|3|3|7|8|8|10|d|1
Rubus corylifolius||s|||||||d|2
Rubus crataegifolius|Korean raspberry|s|2.5||6|6|7|8|d|4
Rubus croceanthus||s|||||||d|2
Rubus cuneifolius|Sand Blackberry|s|0.5||6|7|||d|3
Rubus deliciosus|Rocky Mountain Raspberry|s|3||5|6|7|7|d|2
Rubus deliciosus var. neomexicanus|New Mexico raspberry|s|2|||||||2
Rubus divergens||s|||||||d|2
Rubus ellipticus|Golden Evergreen Raspberry|s|4.5||||||e|4
Rubus enslenii|Northern dewberry|s|3||||||d|2
Rubus flagellaris|Northern Dewberry|s|0.2|2|||||d|3
Rubus flagelliflorus||l|1.8||6|8|8|9|e|2
Rubus floribundo-paniculatus||s|8||5|7|8|10|d|2
Rubus floridus|Sawtooth blackberry|s|3||||||d|1
Rubus flosculosus||s|2.5||7|7|8|9|d|2
Rubus frondosus|Yankee Blackberry|s|0.8||6|6|||d|2
Rubus fruticosus|Blackberry|s|3|3|5|9|7|10|d|5
Rubus geoides||s|0.6||||||d|4
Rubus geophilus|Northern dewberry|s|||||||d|3
Rubus glandicaulis|Glandstem blackberry|s|1.8||||||d|2
Rubus glaucus|Mora De Castilla|s|3||||||d|4
Rubus grayanus||s|2||5|6|7|8|d|2
Rubus gunnianus||s|0.2|0.3|||||d|3
Rubus henryi||l|6|3|6|8|8|9|e|3
Rubus hirsutus||s|2||6|6|7|8|d|2
Rubus hispidus|Swamp Dewberry|s|0.2|1|6|7|||e|2
Rubus humilifolius||h|0.3|||||||2
Rubus hypargyrus niveus||s|||||||d|2
Rubus ichangensis||s|0.3|3|7|7|8|9|d|3
Rubus idaeus|Raspberry|s|2|1.5|6|8|7|9|d|5
Rubus ikenoensis||h|||||||d|2
Rubus illecebrosus|Strawberry-Raspberry|s|0.6|1|7|7|8|8|d|3
Rubus innominatus||s|3||6|6|7|8|d|3
Rubus invisus|Upland dewberry|s|||||||d|2
Rubus jacens|Spreading dewberry|s|0.3|2|||||d|2
Rubus kuntzeanus||s|3||8|8|9|9|d|3
Rubus laciniatus|Oregon Cut-Leaf Blackberry|s|2.5||7|8|8|9|d|5
Rubus lambertianus||s|3||7|8|9|11|e|2
Rubus lanatus||s|||||||d|2
Rubus lasiostylus||s|1.8||6|6|7|8|d|2
Rubus laudatus|Plains blackberry|s|5||||||d|2
Rubus lemurum||s|||||||d|2
Rubus lentiginosus||s|||||||d|2
Rubus leucodermis|Whitebark Raspberry|s|2.5|1|6|6|7|8|d|4
Rubus leucostachys||s|||||||d|3
Rubus lineatus||s|3||6|8|9|10|d|2
Rubus linkianus|Link's blackberry|s|||||||d|1
Rubus loganobaccus|Loganberry|s|2.5|2.5|6|7|7|8|d|5
Rubus louisianus|Sawtooth blackberry|s|2||||||d|2
Rubus macilentus||s|1.5||5|6|7|8|d|2
Rubus macropetalus|California Blackberry|s|||||||d|2
Rubus magnificus||s|||||||d|2
Rubus mesogaeus||s|3||6|6|7|9|d|3
Rubus michiganensis|Michigan dewberry|s|2||||||d|3
Rubus microphyllus|Hsuan Kou Tzu|s|||5|6|||d|3
Rubus moluccanus|Ceylon Blackberry|s|6||||||d|3
Rubus moorei|Bush Lawyer|s|3||||||d|3
Rubus nemorosus||s|||||||d|2
Rubus nepalensis|Nepalese Raspberry|s|0.2|1|6|7|7|8|e|5
Rubus nessensis||s|3||5|7|||d|3
Rubus nigricans|Setose blackberry|s|1||||||d|2
Rubus nitidioides||s|1.5||6|6|||d|3
Rubus niveus|Ceylon Raspberry|s|2.5||6|7|8|9|d|3
Rubus nubigenus|Giant Colombian Blackberry|s|2||||||d|3
Rubus occidentalis|Black Raspberry|s|3||6|6|||d|4
Rubus odoratus|Thimbleberry|s|2.5|2.5|6|9|7|9|d|3
Rubus ostryfolius||s|||||||d|2
Rubus palmatus||s|1.8||5|5|||d|2
Rubus paniculatus||s|3||7|8|9|10|d|2
Rubus parcifrondifer|Silver Creek blackberry|s|||||||d|2
Rubus parviflorus|Thimbleberry|s|2.5|2|6|6|7|8|d|3
Rubus parvifolius|Japanese Raspberry|s|1||5|6|7|8|d|3
Rubus parvus||s|0.2|1|6|7|||e|3
Rubus pascuus|Chesapeake blackberry|s|||||||d|3
Rubus pectinellus|Atibulnak|s|0.2|1|5|6|7|8|d|3
Rubus pedatus|Trailing Wild Raspberry|s|0.3|2|||||d|3
Rubus peltatus||s|1.5||5|6|7|8|d|2
Rubus pensilvanicus|Pennsylvania blackberry|s|3||||||d|2
Rubus pergratus|upland blackberry|s|3||||||d|2
Rubus permixtus|thicket dewberry|s|0.6||||||d|2
Rubus philadelphicus|Philadelphia blackberry|s|||||||d|2
Rubus phoenicolasius|Japanese Wineberry|s|3|1|6|7|8|9|d|5
Rubus platyphyllus||s|||||||d|2
Rubus platysepalus||s|||||||d|2
Rubus procerus|Himalayan Giant Blackberry|s|10||7|8|8|9|d|5
Rubus pseudo-acer||s|||||||d|2
Rubus pubescens|Dwarf Red Blackberry|s|0.5||||||d|2
Rubus pungens oldhamii||s|3||5|6|7|8|d|2
Rubus racemosus||s|||||||d|2
Rubus radicans||h||||||||2
Rubus reticulatus||s|0.1|1|7|8|9|10|d|1
Rubus rhamnifolius||s|||||||d|2
Rubus rolfei|'Emerald Carpet' raspberry|s|0.1|0.6|||7|8|e|2
Rubus rosa|Rose blackberry|s|||||||d|2
Rubus roseus|Mora Silvestre|s|2|||||||3
Rubus rosifolius|Mauritius Raspberry|s|2|2.5|||||e|2
Rubus rubiginosus||s|||||||d|2
Rubus sachalinensis||s|1.5||6|7|7|8|d|2
Rubus salteri||s|1.5||||||d|2
Rubus sanguineus||s|2||||||d|1
Rubus saxatilis|Stone Bramble|s|0.3||6|8|7|9|d|2
Rubus schmidelioides||s|||||||d|2
Rubus serissimus|Chesapeake blackberry|s|||||||d|2
Rubus setchuenensis||s|3.5||7|8|9|10|d|3
Rubus sieboldii|Palmleaf dewberry|s|||||||d|2
Rubus simplex||s|0.5||6|7|8|9|d|2
Rubus species|Hybrid Berries|s|3||5|9|||d|2
Rubus spectabilis|Salmonberry|s|1.8|1|4|4|6|7|d|3
Rubus squarrosus||s|0.3|1|6|8|||e|2
Rubus stans||s|1.5||6|7|8|9|d|2
Rubus stellatus|Nagoon Berry|h|0.3|||||||2
Rubus strigosus|American Red Raspberry|s|2||6|8|7|9|d|3
Rubus sulcatus||s|||||||d|2
Rubus tephrodes||s|3.5||6|8|8|10|d|2
Rubus thibetanus||s|2.5|3|7|8|9|9|d|2
Rubus thyrsanthus||s|1.5||||||d|2
Rubus tricolor|Creeping Bramble|s|0.3|2|7|7|8|9|e|3
Rubus trifidus||s|2||5|5|||e|2
Rubus trivialis|Southern Dewberry|s|1||||||d|4
Rubus tsangorum||s|1||7|8|8|9|d|2
Rubus ulmifolius|Elm-Leaved Bramble|s|3|4|7|7|8|8|d|2
Rubus ursinus|Pacific Dewberry|s|||||||d|3
Rubus vernus||s|||||||d|2
Rubus vestervicensis||s|||||||d|2
Rubus villosus|Low-Running Blackberry|s|1.5||||||d|3
Rubus x neglectus||s|2||||||d|2
Rubus xanthocarpus||h|0.1|1|6|6|7|7||2
Rudbeckia hirta|Black Eyed Susan|h|2|0.5|7|10||||
Rudbeckia laciniata|Cone Flower|h|2.4|1|7|10||||1
Rulingia dasyphylla||s|3||5|5|||e|
Rumex abyssinicus|Spinach Rhubarb|h|3|||||||1
Rumex acetosa|Sorrel|h|0.6|0.3|5|6|6|8||5
Rumex acetosella|Sheeps Sorrel|h|0.3|1|5|8|7|9||4
Rumex alpinus|Alpine Dock|h|1.2|0.3|7|7||||4
Rumex angiocarpus|Common sheep sorrel|h|0.3|||||||1
Rumex aquaticus|Red Dock|h|1.8||7|8||||1
Rumex arcticus|Arctic Dock|h||||||||2
Rumex arifolius|Maiden Sorrel|h|1.2|||||||1
Rumex berlandieri|amamastla|h|0.6|||||||1
Rumex brownii|Swamp Dock|h|0.6||9|11||||2
Rumex bucephalophorus|red dock|h||||||||1
Rumex conglomeratus|Sharp Dock|h|1||7|8||||1
Rumex crispus|Curled Dock|h|0.6|0.3|6|10|7|10||2
Rumex daiwoo|sour dock|h|1|||||||1
Rumex dentatus|toothed dock|h|0.6||5|6||||1
Rumex gmelinii||h|1||5|6||||1
Rumex graminifolius|Grassleaf sorrel|h|0.1|0.5||||||1
Rumex hastatus||h|1||4|5||||2
Rumex hydrolapathum|Great Water Dock|h|1.8||7|9|8|9||1
Rumex hymenosepalus|Canaigre|h|1||5|7||||2
Rumex japonicus||h|1||5|6|6|7||2
Rumex longifolius|dooryard dock|h|1.2||6|7||||1
Rumex maritimus|Golden Dock|h|0.5||6|9||||1
Rumex mexicanus|Mexican Dock|h|1|0.5||||||1
Rumex nepalensis||h|1.2||5|6||||1
Rumex obtusifolius|Round-Leaved Dock|h|1||6|10|7|10||1
Rumex occidentalis|Western Dock|h|1.8|||||||1
Rumex papillaris|Acedera|h|0.2|||||||3
Rumex patientia|Herb Patience|h|1.5|0.5|6|7||||3
Rumex paucifolius|Fewleaved Dock|h||||||||1
Rumex pulcher|Fiddle Dock|h|0.5||6|7||||1
Rumex salicifolius|Willow Dock|h|0.6|||||||1
Rumex sanguineus|Red-Veined Dock|h|1|0.5|6|8||||2
Rumex scutatus|Buckler-Leaved Sorrel|h|0.6|0.6|6|7||||4
Rumex simpliciflorus||h||||||||1
Rumex tenuifolius|Common sheep sorrel|h||||||||1
Rumex tingitanus||h||||||||1
Rumex venosus|Sour Greens|h|0.5||7|8||||1
Rumex vesicarius|Bladder Dock|h|||5|5||||2
Rungia klossii|Mushroom Plant|h|0.6|0.6|||||e|4
Ruscus aculeatus|Butcher's Broom - Knee Holly|s|0.8|1|1|4|||e|1
Ruta chalepensis|Egyptian Rue|s|0.8||6|9|||e|1
Ruta graveolens|Rue|s|0.5|0.5|6|9|||e|1
Ruta montana|Mountain Rue|s|0.3||||||e|1
Sabal etonia|Scrub Palmetto|s|3|2|||||e|2
Sabal mexicana|Mexican Palmetto|c|10|4|5|8|||e|2
Sabal minor|Bush Palmetto|s|3|2|||||e|2
Sabal palmetto|Cabbage Palmetto|u|6|4|6|6|10|12|e|2
Sabatia angularis|Bitter Bloom|h|1||7|8||||1
Sabatia campestris|Prairie Rose Gentian|h|0.2|||||||1
Sabatia elliotii||h|0.5|||||||1
Saccharum hybrids|Energy Cane|h|6|1.5||||||4
Saccharum officinarum|Sugarcane|h|6|1.5||||||4
Sagina japonica|Japanese pearlwort|h|0.2||5|6||||1
Sagina maxima|stickystem pearlwort|h|0.2||7|8||||
Sagittaria aginashi||h||||||||1
Sagittaria brevirosta|Short-Beaked Arrow Leaf|h|1.2||7|9||||2
Sagittaria chapmanii|Chapman's arrowhead|h|0.5||7|9||||
Sagittaria cuneata|Wapato|h|0.8||7|8||||4
Sagittaria graminea|Chinese Arrowhead|h|0.5|||||||1
Sagittaria latifolia|Duck Potato|h|1.2|0.3|7|9||||5
Sagittaria rigida|Sessile-Fruited Arrowhead|h|0.8||7|9||||3
Sagittaria sagittifolia|Arrow Head|h|1|0.5|7|8||||5
Sagittaria sagittifolia leucopetala||h|1||7|8||||3
Sagittaria trifolia|Chinese Arrowroot|h|1||7|8||||4
Salacca zalacca|Salak Palm|s|4|4|||||e|5
Salicornia bigelovii|Dwarf Glasswort|h|0.3||8|9||||4
Salicornia europaea|Glasswort|h|0.3||8|8|9|9||3
Salicornia maritima|Seaside glasswort|h|0.2|||||||3
Salicornia quinqueflora|Chicken Claws|h||||||||1
Salicornia rubra|Red Glasswort|h|0.2||8|9|9|10||1
Salicornia virginica|Virginia Glasswort|h|0.3|||||||3
Salix 'Americana'||u|||||||d|
Salix 'Bowles hybrid'||u|5||||||d|1
Salix 'Forbiana'||s|||||||d|1
Salix acutifolia|Sharp-Leaf Willow|s|10||||||d|1
Salix aegyptiaca||s|4|5|1|2|||d|1
Salix alaxensis|Feltleaf Wiillow|c|10||5|5|||d|1
Salix alba|White Willow|c|25|10|4|5|||d|1
Salix alba caerulea|Cricket Bat Willow|c|25|10|4|5|||d|1
Salix alba vitellina|Golden Willow|c|20|10|4|5|||d|1
Salix amygdaloides|Peach Leaved Willow|c|20||4|4|||d|
Salix appendiculata||s|6||4|5|||d|1
Salix arenaria||s|1||||||d|1
Salix atrocinerea|Rusty Sallow|c|10||3|4|||d|
Salix aurita|Eared Sallow|s|2.5||4|4|||d|
Salix babylonica|Weeping Willow|c|12|12|4|4|||d|1
Salix bakko||u|||||||d|1
Salix bebbiana|Beak Willow|s|7||5|5|||d|
Salix bonplandiana|Sauce|c|10|6|||||e|
Salix brachycarpa|shortfruit willow|s|1.4||||||d|1
Salix caprea|Goat Willow|c|10|8|3|4|||d|1
Salix chaenomeloides|Japanese Pussy Willow|u|6||||||d|1
Salix cinerea|Grey Willow|s|5||3|4|||d|
Salix commutata|undergreen willow|s|3||5|5|||d|1
Salix daphnoides|Violet Willow|c|10|8|2|3|||d|1
Salix decipiens||u|||||||d|1
Salix eriocephala|Missouri Willow|s|4||4|4|||d|
Salix exigua|Coyote Willow|u|9||5|5|||d|1
Salix fluviatilis|River Willow|u|7||5|5|||d|
Salix fragilis|Crack Willow|c|15|15|4|5|||d|1
Salix gilgiana|Willow|s|||||||d|1
Salix gooddingii|Goodding's Willow|c|10||4|4|||d|1
Salix gracilistyla|Rosegold Pussy Willow|s|3|4|3|4|||d|1
Salix hastata|Halberd-Leaved Willow|s|2|2|4|5|||d|1
Salix hookeriana|Dune Willow|s|1||4|5|||d|1
Salix hybrids|Hybrid willows|s|25|15|||||d|3
Salix japonica||s|||||||d|1
Salix koriyanagi|kori-yanagi|s|5||5|5|||d|
Salix lanata|Woolly Willow|s|1.5|1.5|5|7|||d|1
Salix lasiolepis|Arroyo willow|c|12||4|4|||d|
Salix lucida|Shining Willow|s|8||4|5|||d|
Salix lucida lasiandra|Pacific Willow|c|15||4|4|||d|1
Salix matsudana|Corkscrew willow|c|18||5|5|||d|1
Salix miyabeana||s|5||||||d|
Salix nigra|Black Willow|c|12||4|4|||d|1
Salix nipponica||u|||||||d|1
Salix pentandra|Bay Willow|c|10|10|5|5|||d|1
Salix petiolaris|Slender Willow. Meadow willow|s|3||5|5|||d|
Salix piperi|Dune Willow|u|||||||d|1
Salix pulchra|Tealeaf Willow|s|1|1|||||d|1
Salix purpurea|Purple Osier. purpleosier willow|u|5|5|3|4|||d|1
Salix purpurea lambertiana|Purple Osier|u|5|5|3|4|||d|1
Salix repens|Creeping Willow|s|1|1.5|4|5|||d|1
Salix schwerinii||u|||||||d|
Salix scouleriana|Scouler's Willow|c|10||4|4|||d|
Salix sitchensis|Sitka Willow|s|7||||||d|1
Salix sungkianika|Salix sungkianica|u|6||5|5|||d|1
Salix taxifolia|Yew-Leaf Willow|c|10||7|7|||d|1
Salix triandra|Almond-Leaved Willow|u|9||3|5|||d|1
Salix viminalis|Osier. Basket Willow|u|6|4|4|5|||d|1
Salix wallichiana||u|5||4|5|||d|1
Salix x mollisima hippophaeifolia|Osier|s|6||||||d|1
Salix x mollisima undulata||s|6||||||d|1
Salix x rubra|Green-leaved willow|s|6||||||d|1
Salix x smithiana|Silky-leaved Osier|u|9||3|4|||d|1
Salsola collina|Tumbleweed. Slender Russian Thistle|h|1||7|9||||1
Salsola kali|Saltwort|h|0.6||7|9|8|10||3
Salsola komarovii||h|0.3||7|8||||1
Salsola soda|Barilla Plant. Oppositeleaf Russian Thistle|h|0.6|||||||1
Salsola tragus|Prickly Russian Thistle|h|0.5|||||||2
Salvia apiana|White Sage|h|3||4|7||||3
Salvia ballotaeflora||h||||||||1
Salvia carduacea|Thistle Sage|h|0.7||7|7||||2
Salvia carnosa|Purple Sage|s|0.8||7|8|||e|1
Salvia clevelandii|Blue Sage|s|0.6||||||e|1
Salvia columbariae|Chia|h|0.7|0.5|7|9|8|9||3
Salvia dorisiana|Sage Fruity Pineapple|h|1.3|1.3|||||e|3
Salvia dorrii|Purple Sage|s|0.6|||||||3
Salvia elegans|Pineapple Sage|h|1|1|3|5|||e|3
Salvia fruticosa|Greek Sage|s|1|1|||||e|2
Salvia glabrescens||h|0.3|||||||1
Salvia glutinosa|Jupiter's Distaff|h|1.2|1|7|8||||1
Salvia hispanica|Mexican Chia|h|1||7|8||||3
Salvia japonica||h|0.8|8|8|9||||1
Salvia lanata||h|0.3|||||||1
Salvia lanigera|Wrinkle-Leaved Sage|s||||||||1
Salvia lavandulifolia|Spanish Sage|s|0.3|0.5|7|7|||e|2
Salvia leucantha|Mexican Bush Sage|s|1.2|1.2|||||e|
Salvia lyrata|Cancer Weed|h|0.6|0.5|7|8||||
Salvia mellifera|Californian Black Sage|s|2||||||e|1
Salvia microphylla|Blackcurrant Sage|h|1.2|1|8|10|||e|2
Salvia moorcroftiana||h|0.9|0.5||||||1
Salvia multicaulis||s|0.3|0.3|6|8|||e|1
Salvia multiorrhiza|Dan Shen|h|0.6|0.3|6|9||||
Salvia officinalis|Sage|s|0.6|0.6|6|8|||e|4
Salvia plebeia||h|0.5|||||||1
Salvia pomifera|Apple Sage|s|1|1|5|7|||e|2
Salvia pratensis|Meadow Clary|h|1|0.5|7|8||||1
Salvia reflexa|Mintweed|h|0.8|||||||1
Salvia sclarea|Clary|h|1|0.6|8|8||||2
Salvia stachyoides||h||||||||1
Salvia sylvestris|Balkan Clary|h|1|0.5|6|9||||1
Salvia tiliifolia|Lindenleaf sage|h|1||7|8||||1
Salvia tomentosa|Balsamic Sage|h|1||6|7||||1
Salvia verbenaca|Wild Clary|h|0.6||6|9||||2
Salvia viridis|Clary|h|0.5|0.2|6|8||||2
Samanea saman|Rain Tree|c|20|30|||||d|3
Sambucus australasica|Yellow Elderberry|s|6||||||d|2
Sambucus caerulea|Blue Elder|s|3||6|7|8|9|d|4
Sambucus chinensis|Chinese Elder|h|1.5|||||||2
Sambucus ebulus|Dwarf Elder|h|1.2|1|7|8|8|9||1
Sambucus gaudichaudiana|White Elderberry|s|3||||||d|2
Sambucus javanica|Chinese Elder|s|||||||d|1
Sambucus latipinna||s|||||||d|1
Sambucus melanocarpa|Black Elder|s|4||6|7|8|9|d|2
Sambucus mexicana|Mexican Elder|s|1||5|6|||d|2
Sambucus microbotrys|Red Elder|s|2||||||d|1
Sambucus nigra|Elderberry - European Elder|s|6|6|6|7|8|9|d|4
Sambucus nigra spp canadensis|American Elder|s|4|4|7|7|9|9|d|4
Sambucus pubens|American Red Elder|s|4||6|7|||d|3
Sambucus racemosa|Red Elder|s|3||6|7|||d|3
Sambucus racemosa kamtschatica|Red Elder|s|3||4|5|6|7|d|3
Sambucus racemosa sieboldiana||s|4||5|5|||d|1
Sambucus racemosa var. racemosa|Red Coast Elder|s|3||6|7|||d|3
Sambucus wightiana|Elder|h|1|||||||
Sambucus williamsii||s|||||||d|1
Samolus valerandi|Brookweed|h|0.3||6|8||||2
Samolus valerandi parviflorus|Thin-Leaf Brookweed|h|0.4|||||||1
Sanguinaria canadensis|Blood Root|h|0.2|0.3|4|4||||
Sanguisorba annua|Prairie Burnet|h|0.6|||||||1
Sanguisorba canadensis|American Great Burnet|h|1.2|0.6|8|9||||1
Sanguisorba menziesii|Menzies' burnet|h|1.2|||||||1
Sanguisorba minor|Salad Burnet|h|0.6|0.3|5|8|||e|4
Sanguisorba obtusa|Japanese burnet|h|1|0.6|6|7||||1
Sanguisorba officinalis|Great Burnet|h|1|0.6|6|9||||2
Sanguisorba stipulata||h|2|||||||1
Sanguisorba tenuifolia||h|1.2|0.6|7|8||||1
Sanicula canadensis|Black Snakeroot|h|1||5|7||||
Sanicula chinensis|Bian Dou Cai|h|0.6||5|10||||1
Sanicula europaea|Wood Sanicle|h|0.6||5|9||||1
Sanicula marylandica|Maryland Sanicle|h|1.2||5|7||||
Sanicula rubriflora||h|0.5||7|9||||1
Sanicula tuberculata||h|0.2||5|5||||1
Sanicula tuberosa|Turkey Pea|h|0.6|||||||2
Sanseviera aethiopica|Bowstring Hemp|h|0.6||7|7|||e|1
Sansevieria hyacinthoides|African Bowstring Hemp|h|0.5|0.1|||||e|
Sansevieria roxburghiana|Indian Bowstring Hemp|h|1|1|||||e|
Sansevieria trifasciata|Mother-in-Law's Tongue|h|0.8|0.2|||||e|
Sansevieria zeylanica|Bowstring hemp|h|0.6|0.1|||||e|
Santalum acuminatum|Quandong|s|||||||e|1
Santalum austrocaledonicum|Pacific Sandalwood|c|10|10|||||e|
Santalum ellipticum|Coast Sandalwood|u|5|5|||||e|1
Santalum freycinetianum|Lanai Sandalwood|c|10|10|||||e|1
Santalum haleakalae|Haleakala Sandalwood|u|3|3|||||e|1
Santalum lanceolatum||s|||||||e|1
Santalum murrayanum||u|||||||e|1
Santalum paniculatum|Mountain Sandalwood|u|7.5|7.5|||||e|1
Santalum spicatum|West Australian Sandalwood|s|4|4|||||e|2
Santalum yasi|Yasi|c|10|10|||||e|
Santolina chamaecyparissus|Cotton Lavender|s|0.6|1|7|8|||e|2
Santolina pinnata neopolitana||s|0.6|1|7|7|||e|
Santolina rosmarinifolia|Holy Flax|s|0.5|1|7|8|||e|2
Sapindus drummondii|Western Soapberry|c|12||5|6|11|11|d|1
Sapindus marginatus|Wingleaf soapberry|c|15||5|6|11|11|d|1
Sapindus mukorossi|Chinese Soapberry|c|20|20|||||d|1
Sapindus saponaria|Soapberry|c|10|8|||||e|
Sapium japonicum||s|5||6|6|||d|1
Sapium sebiferum|Vegetable Tallow|u|9|5|1|2|||d|2
Saponaria ocymoides|Tumbling Ted. Rock Soapwort|h|0.1|0.5|7|8||||
Saponaria officinalis|Soapwort|h|1|1|7|9||||
Saraca asoca|Asoka Tree. Sorrow-less Tree|u|9|9|||||e|
Sarcobatus vermiculatus|Greasewood|s|2.7||7|7|9|9|d|2
Sarcocornia pacifica|Pacific swampfire|h|0.6||8|9||||1
Sarcocornia utahensis|Utah Pickleweed|h|0.2||8|9||||1
Sargentodoxa cuneata||l|7.5||5|5|||d|
Sarracenia flava|Yellow Trumpet|h|0.5|0.5|4|5||||
Sarracenia purpurea|Pitcher Plant|h|0.3|0.3|4|5|||e|
Sasa cernua||s|1.8||||||e|1
Sasa chimakisasa||s|||||||e|1
Sasa kurilensis|Chishima Zasa|s|2.5||||||e|4
Sasa nipponica|Miyako-Zasa|s|0.8||||||e|4
Sasa palmata|Broadleaf Bamboo|s|2.5|5|||||e|
Sasa senanensis||s|1.8||||||e|2
Sasa veitchii|Kuma-Zasa|s|1.5|3|||||e|1
Sasaella ramosa|Azuma-Zasa|s|1|3|||||e|
Sasamorpha borealis||s|3||||||e|1
Sassafras albidum|Sassafras|c|25|15|5|6|||d|5
Satureja cilicica|Cilician Savory|s|0.3|||||||3
Satureja hortensis|Summer Savory|h|0.3|0.4|7|8||||3
Satureja montana|Winter Savory|s|0.4|0.3|7|10|||e|4
Satureja spicigera|Creeping Savory|h|0.1|0.6|8|9||||3
Satureja subspicata|Dwarf Savory|s|0.2|||||||3
Satureja thymbra|Thyme-Leaved Savory|s|0.4|0.4|5|6||||2
Sauropus androgynus|Sweet Leaf|s|3|3|||||e|5
Saururus cernuus|Swamp Lily|h|0.5|0.3|7|8||||
Saururus chinensis||h|1.2||8|9||||
Saussurea affinis||h|0.6|||||||1
Saussurea costus|Costus|h|3|1|7|8||||2
Saussurea diamantica||h||||||||1
Saussurea gracilis||h||||||||1
Saussurea graminifolia||h|0.2|||||||
Saussurea grandifolia||h||||||||1
Saussurea lyrata|Lyrate Sawwort|h|0.8|||||||2
Saussurea maximowiczii||h|1.5|||||||1
Saussurea obvallata||h|0.3|||||||
Saussurea parviflora||h||||||||1
Saussurea pulchella||h|1.5||7|8||||1
Saussurea roylei||h|0.5|||||||
Saussurea serrata amurensis||h||||||||1
Saussurea ussuriensis||h|1.2|||||||1
Saxifraga cortusifolia||h|0.4||9|9||||1
Saxifraga fortunei|Saxifrage|h|0.4|0.4|9|10||||1
Saxifraga fusca||h|0.2|||||||1
Saxifraga japonica||h|0.3|||||||1
Saxifraga mertensiana|Wood saxifrage|h||||||||1
Saxifraga micranthidifolia|Mountain Lettuce|h|1||5|6||||3
Saxifraga oblongifolia||h|0.2|||||||1
Saxifraga pensylvanica|Swamp Saxifrage|h|0.5|0.5||||||1
Saxifraga punctata|Dotted Saxifrage|h|0.1|||||||1
Saxifraga spicata|Spiked Saxifrage|h||||||||1
Saxifraga stolonifera|Strawberry Saxifrage|h|0.2|0.3|7|8|||e|2
Scabiosa columbaria|Pigeon's Scabious|h|0.8|0.8|7|9||||1
Scabiosa fischeri||h|0.5|0.3|7|10||||1
Scabiosa japonica||h|0.3||6|9||||1
Scaevola spinescens|Currant Bush|s|1.5|||||||1
Scandix grandiflora||h||||||||1
Scandix pecten-veneris|Shepherd's Needle|h|0.5||4|7||||2
Schinus molle|California Peppertree|u|8|8|4|6|||e|2
Schinus polygamus|Huigen|s|4.5||5|5|||e|1
Schinziophyton rautanenii|Mongongo Nut. Manketti Tree|c|12|12|||||d|3
Schisandra chinensis|Magnolia Vine|l|9||4|5|8|10|d|4
Schisandra grandiflora||l|6||4|5|8|9|d|4
Schisandra henryi||l|6||4|5|||d|3
Schisandra repanda||l|6||5|6|||d|2
Schisandra rubriflora||l|6|6|4|5|9|10|d|4
Schisandra sphenanthera||l|7||4|5|||d|2
Schizolobium parahyba|Guapiruvu|c|25|25|||||d|
Schizomeria ovata|White Cherry|c|10|||||||1
Schizophragma hydrangeoides|Japanese Hydrangea Vine|l|12|12|7|9|||d|1
Schizophragma integrifolium||l|12||7|7|||d|
Schizostachyum spp|Clumping Bamboo|s|10|4|||||e|2
Schleichera oleosa|Malay Lac Tree. Lac tree|c|30|25|||||d|3
Schoenoplectiella mucronata|Ricefield bulrush|h|1.5|0.3|||||e|1
Schoenoplectus acutus|Hardstem Bulrush|h|2|||||||4
Schoenoplectus americanus|American Threesquare|h|1|||||||2
Schoenoplectus californicus|California Bulrush|h|4|||||||4
Schoenoplectus californicus tatora|Totora|h|2|0.3|||||e|2
Schoenoplectus pungens|Common Threesquare|h|1|||||||2
Schoenoplectus tabernaemontani|Softstem Bulrush|h|2|||||||4
Sciadopitys verticillata|Umbrella Pine|c|15|6|5|5|||e|
Scilla scilloides||t|0.4|0.1|8|9||||1
Scirpus acutus|Hard Stem Bulrush|h|2||||7|8||3
Scirpus affinis||h|0.6|||||||2
Scirpus americanus|American Bulrush|h|0.6||6|7|8|9||2
Scirpus caldwellii||h|1.5|||||||
Scirpus cyperinus|Woolly Grass Bulrush|h|1.5||8|9|8|9||1
Scirpus fluviatilis|River Bulrush|h|2|||||||2
Scirpus lacustris|Bulrush|h|2.5||6|8|8|9||3
Scirpus litoralis|Bulrush|h||||||||
Scirpus maritimus|Seaside Bulrush. Cosmopolitan Bulrush|h|1|1|7|8|8|9||3
Scirpus medianus||h|2|||||||
Scirpus microcarpus|Panicled Bulrush|h|1.5||||6|7||3
Scirpus nevadensis|Nevada Bulrush|h|0.3|||||||2
Scirpus paludosus|Bayonet Grass|h|0.5|||||||2
Scirpus subterminalis|Water Bulrush|h|0.6||||7|8||2
Scirpus ternatus||h|1|||||||1
Scirpus validus|River Club-Rush|h|1.5||7|8||||2
Scirpus validus creber|Soft-Stem Bulrush|h|1.5||7|8||||2
Scleranthus annuus|Knawel|h|0.3||6|8||||
Sclerocarya birrea|Marula|c|13|13|||||d|3
Scolymus grandiflorus|common goldenthistle|h|1||5|5||||1
Scolymus hispanicus|Spanish Salsify|h|1||5|5||||3
Scolymus maculatus|Spotted Golden Thistle|h|1||7|7||||2
Scoparia dulcis|Sweet Broom|h|0.8|0.3||||||2
Scopolia carniolica|Scopolia|h|0.6|0.6|4|6||||
Scopolia japonica|Japanese belladonna|h|0.6||5|5||||
Scorpiurus muricatus|Prickly scorpion's-tail|h|0.5|||||||1
Scorpiurus vermiculatus||h|0.5|||||||1
Scorzonera acanthoclada|Teke-Saghyz|h||||||||
Scorzonera albicaulis||h|0.3|||||||2
Scorzonera austriaca||h|0.5|||||||2
Scorzonera crocifolia||h|0.5|||||||1
Scorzonera divaricata||h||||||||2
Scorzonera hispanica|Scorzonera|h|1||6|9||||4
Scorzonera hissaricata||h||||||||
Scorzonera mollis||h|0.3||6|7||||2
Scorzonera mongolica||h||||||||2
Scorzonera papposa||h|0.3|||||||2
Scorzonera parviflora||h|0.6|||||||1
Scorzonera ptilophora||h||||||||2
Scorzonera racemosa||h||||||||
Scorzonera schweinfurthii||h||||||||1
Scorzonera tau-saghyz|Tau-Saghyz|h|||5|6||||
Scorzonera tragapogonoides||h||||||||
Scorzonera tuberosa||h|0.1|||||||1
Scorzonera turkestanica||h||||||||
Scorzonera undulata||h|0.3|||||||2
Scorzonera undulata deliciosa||h|0.3|||||||3
Scorzonera virgata||h|0.3|||||||
Scrophularia buergeriana|Buerger's Figwort|h|1.2||7|7||||
Scrophularia marilandica|Carpenter's Square|h|3||8|9||||
Scrophularia ningpoensis||h|1|0.4|6|10||||
Scrophularia nodosa|Knotted Figwort|h|1|0.3|6|9||||1
Scrophularia umbrosa|Water Betony|h|1.5||6|9||||1
Scutellaria baicalensis|Baikal Skullcap - Huang-Qin|h|0.3|0.3|8|8||||1
Scutellaria barbata|Barbed Skullcap|h|0.5||5|7||||
Scutellaria galericulata|Common Skullcap|h|0.5||6|9||||
Scutellaria indica||h|0.3|0.2|6|8||||1
Scutellaria lateriflora|Virginian Skullcap|h|0.6|0.4|6|8||||
Searsia lancea|African Sumac|u|5|||||||2
Sebaea ovata|Yellow Centaury|h|0.2||7|8||||
Secale cereale|Rye|h|1.8|0.1|5|7|8|9||4
Secale cereale ancestrale|Rye|h||||||||2
Secale hybrids|Perennial cereal rye|h|1.8|0.3||||||5
Secale strictum|Mountain Rye|h|1.2|0.3|6|8|8|9||5
Secale strictum kuprijanovii||h|1.2|||||||5
Secale sylvestre||h|1.2|||||||3
Secale vavilovii||h|1.2|||||||2
Sechium edule|Chayote|l|12|0.5||||||4
Securidaca longipedunculata|Violet Tree|u|6||||||d|1
Securinega suffruticosa||s|1.5||8|9|9|10|d|1
Sedum acre|Common Stonecrop|h|0.1|0.3|6|7|||e|1
Sedum aizoon|Sedum|h|0.4|0.4|7|8|||e|1
Sedum album|Small Houseleek|h|0.1|0.5|7|8|||e|1
Sedum anacampseros|Loce Restorer|h|0.1|0.5|7|8||||1
Sedum arboroseum|Garden Stonecrop|h|0.5||9|10||||1
Sedum divergens|Pacific Stonecrop|h|0.2||7|8|||e|1
Sedum forsterianum|Stonecrop|h|0.2||6|7|||e|1
Sedum japonicum||h|0.2||7|8|||e|1
Sedum kamtschaticum|Orange stonecrop|h|0.1|0.3|7|8|||e|1
Sedum lanceolatum|Spearleaf Stonecrop|h|0.2||7|8|||e|1
Sedum lineare|Needle stonecrop|h|0.3|0.5|7|8|||e|1
Sedum makinoi|Stonecrop|h|0.2|0.3|7|8|||e|1
Sedum oreganum|Oregon stonecrop|h|0.2|0.3|7|8|||e|1
Sedum rupestre|Crooked Yellow Stonecrop|h|0.1|0.3|7|8|||e|1
Sedum sarmentosum|stringy stonecrop|h|0.1||7|7|||e|1
Sedum sediforme||h|0.5||7|8|||e|1
Sedum spathulifolium|Broadleaf Stonecrop|h|0.1|0.5|6|7|||e|1
Sedum spectabile|Ice Plant|h|0.4|0.4|9|10||||2
Sedum spurium|Caucasian Stonecrop|h|0.2|0.5|7|8|||e|1
Sedum stenopetalum|Wormleaf Stonecrop|h|0.2|0.3|6|7|||e|1
Sedum stoloniferum|Stolon stonecrop|h|0.2|0.5|6|7|||e|1
Sedum telephium|Orpine|h|0.5|0.3|7|8||||1
Sedum ternatum|Woodland stonecrop or Wild stonecrop|h|0.2|0.3|||||e|2
Selaginella tamariscina||h|0.1||||||e|1
Semecarpus anacardium|Marking Nut Tree. Oriental Cashew|c|25|25|||||d|2
Semiaquilegia adoxoides|Tian Kui|h|0.3||5|5||||
Semiarundinaria fastuosa|Narihiradake|s|7.5|3|||||e|5
Semiarundinaria murielae|Umbrella Bamboo|s|4|1|||||e|
Sempervivum arachnoideum|Cobweb Houseleek|h|0.1|0.2|7|7|||e|
Sempervivum caucasicum||h|0.2||7|8|||e|1
Sempervivum tectorum|Houseleek|h|0.2|0.2|6|7|||e|2
Senecio cannabifolius|Aleutian ragwort|h|2|||||||1
Senecio cineraria|Cineraria|s|0.6|1|6|8|||e|
Senecio erucifolius|Hoary Groundsel|h|0.6|0.6|7|8||||
Senecio jacobaea|Ragwort|h|1|0.5|6|10||||
Senecio nemorensis||h|2||7|8||||1
Senecio nemorensis fuchsii||h|2||7|8||||1
Senecio nikoensis||h|1|||||||1
Senecio pierotii||h|0.6|||||||1
Senecio pseudoarnica|Seaside Ragwort|h|0.5||7|8||||1
Senecio scandens||l|5||9|10|||e|
Senecio sylvaticus|Mountain Groundsel|h|0.6|0.6|7|8||||
Senecio viscosus|Sticky Groundsel|h|0.4||7|9||||
Senecio vulgaris|Groundsel|h|0.3|0.2||||||1
Senefeldera verticillata|Senefeldera|c|12|12|||||e|
Senegalia catechu|Black Catechu|c|20|15|||||d|2
Senegalia greggii|Catclaw Acacia|u|6|||||||2
Senegalia senegal|Gum Arabic|s|6|6|||||d|3
Senna alata|Ringworm Bush|s|4|4|||||d|2
Senna auriculata|Matara Tea. Tanner's cassia|u|5|4|||||d|2
Senna marilandica|Wild Senna|s|1.5|0.8|7|10|||d|
Senna siamea|Siamese Senna|c|12|12|||||e|1
Senna singueana|Winter cassia|u|5|4|||||d|2
Senna tora|Stinking Cassia|h|1||5|6||||1
Sequoia sempervirens|Coastal Redwood|c|110|20|2|4|||e|
Sequoiadendron giganteum|Big Tree|c|90|20|3|4|||e|
Serenoa repens|Saw Palmetto|s|3|2|||||e|2
Serratula coronata||h|1.5||8|10||||1
Serratula tinctoria|Saw-Wort|h|1||7|9||||1
Sesamum indicum|Sesame|h|1|0.5|7|7||||3
Sesbania bispinosa|Prickly Sesban|h|2|1||||||2
Sesbania cannabina|River Hemp|h|3|||||||
Sesbania grandiflora|Vegetable Hummingbird|c|12|10|||||d|3
Sesbania herbacea|Colorado River Hemp|h|3|||||||
Sesbania sesban|Sesban|s|5|5||||||2
Seseli gummiferum||h|1.2||7|9||||
Seseli libanotis|mooncarrot|h|0.6||7|8||||1
Sesuvium portulacastrum|Sea Purslane|h|0.2||5|7||||3
Setaria italica|Foxtail Millet|h|0.5|0.1|8|10|9|10||4
Setaria palmifolia|Highland Pitpit. Palm Grass|h|3|2|||||e|3
Setaria pumila|Yellow Bristle Grass|h|0.8||8|10|9|10||2
Setaria viridis|Green Bristle Grass|h|0.5|0.1|8|10|9|10||2
Setaria viridis pycnocoma||h|0.8||8|10|9|10||2
Shepherdia argentea|Buffalo Berry|s|4|4|3|3|7|12|d|3
Shepherdia canadensis|Buffalo Berry|s|2.5||4|4|7|9|d|3
Shepherdia rotundifolia|Roundleaf Buffaloberry|s|2|||||||3
Sherardia arvensis|Field Madder|h|0.3||5|10||||
Shibataea kumasasa|Bamboo|s|0.8|0.3|||||e|
Shorea balangeran|Red Balau|c|25|20|||||e|
Shorea javanica|Dammar|c|40|30|||||e|1
Shorea johorensis|Seraya majau|c|50|30|||||e|
Shorea macrophylla|Light Red Meranti|c|35|25|||||e|3
Shorea obtusa|Taengwood Balau|c|20|15|||||d|
Shorea polysperma|Dark-red Philippine-mahogany|c|25|20|||||e|
Shorea quadrinervis|Light Red Meranti|c|30|25|||||e|
Shorea robusta|Sal Tree|c|40|30|||||e|4
Shorea siamensis|Dark red meranti|c|18|15|||||d|
Sicyos angulatus|Bur Cucumber|l|8||7|9|8|10||1
Sida rhombifolia|Broom Jute. Common Sida. Arrow-leaf Sida|s|1|0.3|||||e|2
Sidalcea acuta||h||||||||1
Sidalcea malviflora|Checkerbloom|h|0.8|||||||3
Sidalcea neomexicana|New Mexico Prairie Mallow|h|0.8|||||||1
Sideritis hyssopifolia|Hyssop-leaved mountain ironwort|s|0.4|||||||3
Sideritis scardica|Greek Mountain Tea|h|0.4|||||||2
Sideritis syriaca|Ironwort|h|0.4|||||||1
Sideritis theezans||h||||||||1
Siegesbeckia orientalis pubescens||h|1.2|||||||1
Silaum silaus|Pepper Saxifrage|h|1||6|8||||1
Silene acaulis|Moss Campion|h|0.1|0.2|7|8|||e|1
Silene conoidea|weed silene|h|0.3||6|7||||
Silene dioica|Red Campion|h|0.5|0.3|5|7||||
Silene firma|Catchfly|h|0.9||6|7||||1
Silene gallica|common catchfly|h|0.4||6|10||||
Silene latifolia|White Campion|h|0.6||5|9||||
Silene nigrescens||h|0.1|||||||
Silene vulgaris|Bladder Campion|h|0.6||6|8||||2
Silphium integrifolium|Prairie Rosinweed|h|1.8|0.9||||||3
Silphium laciniatum|Compass Plant|h|2|0.6|7|8||||2
Silphium laeve||h||||||||1
Silphium perfoliatum|Cup Plant|h|2.5||7|7||||
Silphium terebinthinaceum|Prairie Dockm|h|1.5|1|7|8||||
Silphium trifoliatum|Whorled rosinweed|h|1.8|1.8||||||
Silybum marianum|Milk Thistle|h|1.2|1|7|9||||3
Simarouba amara|Paradise tree|c|25|20|||||e|3
Simarouba glauca|Paradise Tree|c|15|15|||||e|3
Simmondsia chinensis|Jojoba|s|2|2|||||e|2
Sinapis alba|White Mustard|h|0.6|0.3|6|8|7|9||3
Sinapis arvensis|Charlock|h|0.8||5|7|5|8||2
Sinofranchetia chinensis||l|15||5|5|10|10|d|2
Sinomenium acutum||l|6||6|6|||d|1
Siphonostegia chinensis||h|0.5||6|8||||1
Sison amomum|Bastard Stone-Parsley|h|1||7|9||||2
Sisymbrium altissimum|Tumble Mustard|h|1||6|8|7|9||1
Sisymbrium crassifolium||h|0.8|||||||1
Sisymbrium irio|London Rocket|h|0.5||6|8|7|9||1
Sisymbrium loeselii|Small tumbleweed mustard|h|0.5|||||||
Sisymbrium matritense||h|0.9|||||||1
Sisymbrium officinale|Hedge Mustard|h|0.6|0.3|6|7|7|8||1
Sisyrinchium angustifolium|Bermuda Blue-Eyed Grass|h|0.4||7|8||||1
Sium helenianum||h||||||||1
Sium latifolium|Water Parsnip|h|2||7|8||||1
Sium serra||h||||||||1
Sium sisarum|Skirret|h|1|0.4|7|7||||4
Sium suave|Water Parsnip|h|1.2||7|8||||3
Skimmia japonica|Japanese Skimmia|s|2|2|4|5|||e|
Skimmia laureola||s|1.5||4|6|||e|1
Smilacina japonica||h|0.6|0.6|5|6||||1
Smilacina purpurea||h|0.3|0.5|5|6||||1
Smilacina racemosa|False King Solomon's seal|h|0.9|0.6|5|6||||3
Smilacina stellata|Starry False King Solomon's Seal|h|0.7|0.6|5|6||||2
Smilax aristolochiifolia|Mexican Sarsaparilla|l|5|0.5|||||e|2
Smilax aspera|Sarsaparilla|l|3||8|9|||e|3
Smilax auriculata|Earleaf Greenbrier|l|7||5|7|||e|2
Smilax bona-nox|Greenbriar|l|6||6|6|||d|3
Smilax china|China Root|l|4.5||5|5|10|10|d|4
Smilax cordifolia||h||||||||1
Smilax discotis||l|7||5|6|10|10|d|1
Smilax febrifuga|Ecuadorian Sarsaparilla|l|12|0.5|||||e|3
Smilax glabra|tufuling|l|3||7|11|11|4|d|2
Smilax glauca|Cat Greenbrier|l|5||6|6|||e|2
Smilax glyciphylla|Sarsparilla|l|||||||e|1
Smilax herbacea|Carrion Flower|l|2.5||5|6||||4
Smilax hispida|Hag Briar|l|15||6|6|||d|2
Smilax lanceifolia||l|2||9|3|11|3|d|2
Smilax laurifolia|Laurel Greenbrier|l|6||7|8|||e|3
Smilax nipponica||l|2||4|5|8|9||3
Smilax officinalis|Honduran sarsaparilla|l|25|0.5|||||e|2
Smilax pseudochina|False China Root|l|2||6|7|||d|3
Smilax riparia||l|||6|7|10|10||2
Smilax rotundifolia|Horse Brier|l|12||6|6|||d|3
Smilax sieboldii||l|2||6|7|||e|1
Smilax tamnoides|Bristly Greenbrier|l|||5|6|||d|2
Smilax trinervula||h|1||4|5|10|11|d|1
Smyrnium olusatrum|Alexanders|h|1.2|0.7|5|6||||3
Smyrnium perfoliatum||h|1.5|0.6|6|8||||3
Solanecio biafrae|Sierra Leone Bologi|l|2|0.5||||||4
Solanum aethiopicum|Mock Tomato|s|2.5||7|9|8|10|d|3
Solanum ajanhuiri|Ajanhuiri|h||||||||2
Solanum americanum|American Nightshade|h|1|||||||1
Solanum andigenum|Andigena|h||||||||2
Solanum aviculare|Kangaroo Apple|s|1.8||7|10|8|10|e|2
Solanum boreale||h||||||||1
Solanum boyacense||h||||||||1
Solanum cari||h||||||||1
Solanum carolinense|Horse Nettle|h|1||7|8||||
Solanum chaucha|Chaucha|h||||||||1
Solanum curtilobum|Rucki|h||||||||2
Solanum dulcamara|Bittersweet. Bittersweet Nightshade|l|2.5|2.5|6|9||||
Solanum fendleri|Wild Potato|h||||||||3
Solanum jamesii|Colorado Wild Potato|h|0.2|||||||2
Solanum juzepczukii|Rucki|h||||||||2
Solanum kurzii||h||||||||1
Solanum laciniatum|Kangaroo Apple|s|3||8|10|||e|2
Solanum linearifolium|Mountain Kangaroo Apple|s|||||||e|2
Solanum liximitante||h||||||||1
Solanum luteum||h||||||||1
Solanum lycopersicum|Tomato|h|2|1.5||||||5
Solanum lyratum||l|2||6|10||||1
Solanum maglia||h||||||||2
Solanum melongena|Aubergine|h|1||7|9|8|10||3
Solanum muricatum|Pepino|s|1|1|8|10|9|11|e|4
Solanum nigrum|Black Nightshade|h|0.6|0.3|7|9|8|10||2
Solanum paniculatum|Jurubeba|s|2|2||||||
Solanum phureja|Phureja|h||||||||3
Solanum piliferum||h||||||||2
Solanum pimpinellifolium|Currant Tomato|h|1|0.5||||||4
Solanum quitoense|Naranjilla|s|2.5|2.5|||||d|4
Solanum retroflexum|Sunberry|h||||||||2
Solanum rybinii||h||||||||1
Solanum scabrum|Garden Huckleberry|h|0.6|0.3|7|9|8|10||3
Solanum septemlobum|Qing Qi.|h|2|||||||1
Solanum simile|Oondoroo|s|2|1.5||||||1
Solanum sisymbriifolium|Sticky Nightshade|h|1|||||||1
Solanum stenotomum|Pitiquiña|h||||||||3
Solanum stenotomum goniocalyx|Limeña|h||||||||3
Solanum torvum|Pea Eggplant|s|2.5|1.5|||||e|3
Solanum triflorum|Cutleaf Nightshade|h|0.8|||||||2
Solanum tuberosum|Potato|h|1|||||||5
Solanum vescum|Green Kangaroo Apple|s|2||||||e|2
Soldanella alpina||h|0.3||5|5||||
Solidago canadensis|Canadian Goldenrod|h|1.8|1|8|10|9|10||2
Solidago canadensis scabra|Canadian Goldenrod|h|1.8|1|8|9|9|10||2
Solidago fistulosa|Pine barren goldenrod|h|1.8|||||||
Solidago flexicaulis|Zigzag goldenrod|h|0.6|0.6||||||
Solidago gigantea|Giant Goldenrod|h|1.2||9|9||||
Solidago graminifolia|Flat-Topped Goldenrod|h|1.5||9|10||||1
Solidago japonica||h||||||||1
Solidago leavenworthii|Leavenworth's goldenrod|h|1.2|||||||
Solidago missouriensis|Prairie Goldenrod|h|1.2|0.6|7|9||||2
Solidago nemoralis|Old-Field Goldenrod|h|0.3|||||||1
Solidago odora|Sweet Goldenrod|h|1.2||7|8||||2
Solidago radiata||h||||||||1
Solidago rigida|Stiff Goldenrod|h|1.2||9|9||||
Solidago spathulata|Coast Goldenrod|h|0.6||6|9||||1
Solidago spectabilis|Nevada Goldenrod|h|0.5||7|8||||1
Solidago suaveolens|anisescented goldenrod|h||||||||1
Solidago virgaurea|Goldenrod|h|0.6|0.4|7|10||||1
Sonchus arvensis|Field Milk Thistle|h|1.2||7|10||||2
Sonchus asper|Prickly Sow Thistle|h|0.5||6|8||||2
Sonchus brachyotus||h|0.6|||||||1
Sonchus crassifolius|Ensaladetas|h|0.4|||||||2
Sonchus kirkii|Shore Sow Thistle|h||||||||1
Sonchus oleraceus|Sow Thistle|h|1||6|8||||2
Sonchus tenerrimus|Clammy Sow Thistle|h|0.8|||||||1
Sonneratia caseolaris|Firefly mangrove|c|15|15|||||e|2
Sophora davidii|Sophora|s|2.5|2.5|6|7|||d|1
Sophora flavescens|Ku Shen|s|1.5|1|7|8|||e|
Sophora japonica|Japanese Pagoda Tree|c|20|20|9|9|||d|2
Sophora mollis||s|2||||||d|1
Sophora moorcroftiana||s|1.2||6|6|||e|
Sophora secundiflora|Mescal Bean|c|10||4|5|||e|
Sophora sericea|Silky Sophora|h|0.3|||||||3
Sophora tetraptera|Kowhai|c|10|6|5|5|||e|
Sophora tonkinensis||s|1||6|7||||
Sorbaria sorbifolia|false spiraea|s|1.8|3|7|8|||d|1
Sorbopyrus auricularis|Bollwyller Pear|c|12||5|5|||d|3
Sorbopyrus species||c|10||4|4|||d|3
Sorbus alnifolia|Korean Mountain Ash|c|15|8|5|5|9|10|d|1
Sorbus americana|American Mountain Ash|c|10|7|5|6|9|10|d|1
Sorbus aria|Whitebeam|c|12|8|5|6|9|10|d|3
Sorbus aucuparia|Mountain Ash|c|15|7|5|6|8|9|d|2
Sorbus austriaca||c|10||5|6|9|10|d|2
Sorbus commixta||c|10|6|5|5|9|9|d|1
Sorbus decora|Showy Mountain Ash|c|10|8|5|6|||d|1
Sorbus devoniensis|Devon Whitebeam|c|13||5|6|9|10|d|3
Sorbus domestica|Service Tree|c|15||5|5|9|10|d|5
Sorbus gracilis||s|2||5|5|||d|1
Sorbus hybrida|Swedish Service Tree|u|9||5|5|9|9|d|1
Sorbus intermedia|Swedish Whitebeam|c|12|12|5|5|9|10|d|2
Sorbus japonica||c|20||5|5|||d|1
Sorbus lanata||c|10||5|5|||d|3
Sorbus latifolia|French Hales|c|14|10|5|5|9|10|d|4
Sorbus mougeotii||c|18||5|5|9|9|d|4
Sorbus pohuashanensis||c|10|8|5|5|9|10|d|1
Sorbus sambucifolia|Siberian mountain ash|s|||5|5|||d|2
Sorbus scopulina|Western Mountain Ash|s|4|4|5|5|10|10|d|2
Sorbus sitchensis|Sitka Mountain Ash|s|1.8||5|5|||d|1
Sorbus species||c|10|7|5|5|||d|2
Sorbus thibetica|Tibetan whitebeam|c|20|15|5|5|10|10|d|3
Sorbus torminalis|Wild Service Tree|c|20||6|6|9|10|d|4
Sorbus vestita||c|10||5|5|||d|1
Sorghum bicolor|Sorghum|h|5||8|10|9|10||4
Sorghum halepense|Johnson Grass|h|2|1.2|8|10|9|10||3
Sorghum hybrids|Perennial Sorghum|h|3|1||||||4
Sparaxis bulbifera||t|0.6|0.2|4|5||||1
Sparganium americanum|Bur-Reed|h|1||6|8||||1
Sparganium androcladum|Branching Bur-Reed|h|1.2||6|8||||1
Sparganium erectum|Bur Reed|h|1|0.6|6|8||||2
Sparganium longifolium||h||||||||1
Sparganium stoloniferum||h|||5|10||||1
Spartina anglica|Cord Grass|h|1.3|||||||
Spartina pectinata|Prairie Cord Grass|h|1.8||5|7||||
Spartina x townsendii|Townsend's Cord Grass|h|1.2||6|8||||
Spartium junceum|Spanish Broom|s|3.5|3|6|9|||d|
Spergula arvensis|Corn Spurrey|h|0.5|||||||1
Spergularia rubra|Sandwort|h|0.3||5|9||||1
Sphaeralcea ambigua|Apricot Mallow|h|0.7|||||||1
Sphaeralcea angustifolia|Narrow-Leaved Globemallow|h|1.3|||||||2
Sphagneticola trilobata|Singapore daisy|g|0.4|0.4|||||e|
Sphagnum cymbilifolium|Sphagnum Moss|h|0.3|0.3|||||e|
Sphenostylis stenocarpa|African Yam Bean|l|2|0.3||||||4
Spigelia marilandica|Indian Pink|h|0.5|0.3|7|7||||
Spinacia oleracea|Spinach|h|0.3||6|9||||3
Spiraea alba|White Meadowsweet|s|1.5||7|8|||d|1
Spiraea betulifolia aemiliana||s|0.3||7|8|||d|1
Spiraea blumei||s|1.5||5|6|||d|1
Spiraea canescens||s|3|2|7|8|||d|
Spiraea douglasii|Steeplebush|s|2.5||6|9|||d|
Spiraea henryi||s|3||7|8|||d|1
Spiraea hirsuta||s|1.5||6|7|||d|1
Spiraea japonica|Japanese Spiraea|s|1.5||8|9|||d|
Spiraea nervosa angustifolia||s|1.5||5|7|||d|1
Spiraea prunifolia|Bridalwreath Spiraea|s|2.5|2.5|4|5|||d|1
Spiraea pyramidata|Spirea|s|1||7|8|||d|1
Spiraea salicifolia|Bridewort|s|1.8||6|9|||d|1
Spiraea thunbergii|Thunberg's meadowsweet|s|1.5|2|5|5|||d|
Spiraea tomentosa|Hardhack|s|1.5||7|8|||d|
Spiraea x arguta|Garland Spiraea|s|2.5|2.5|4|5|||d|
Spiranthes spiralis|Autumn Lady's Tresses|h|0.2|0.1|8|9||||
Spirodela polyrrhiza|Great Duckweed|h|||7|7||||1
Spirostachys africana|African mahogany tree|u|7.5|5|||||d|
Spondias dulcis|Golden Apple|c|15|15|||||d|4
Spondias mombin|Yellow Mombin|c|20|20|||||d|4
Spondias purpurea|Purple Mombin Red Mombin|c|10|10|||||d|4
Spondias tuberosa|Imbu|u|6|8|||||d|4
Sporobolus airoides|Alkali Sakaton|h|0.8|0.2||||||1
Sporobolus asperifolius||h|0.3|||||||1
Sporobolus caroli|Fairy Grass|h|0.4|||||||1
Sporobolus contractus|Spike Dropseed|h|0.8|||||||1
Sporobolus cryptandrus|Sand Dropseed|h|1||7|8||||3
Sporobolus fimbriatus|Perennial Dropseed. Dropseed grass|h|1.2|0.1||||||2
Sporobolus flexuosus|Mesa Dropseed|h||||||||1
Sporobolus giganteus|Giant Dropseed|h|2|||||||2
Sporobolus indicus|Smut Grass|h||||||||1
Sporobolus pallidus||h||||||||1
Sporobolus wrightii|Big Sacaton|h|1.5|||||||2
Stachys affinis|Chinese Artichoke|h|0.5||7|8||||4
Stachys baicalensis||h|0.6||7|7||||1
Stachys bullata|California Hedgenettle|h|0.9|||||||
Stachys germanica|Downy Woundwort|h|1||7|8||||
Stachys hyssopifolia|hyssopleaf hedgenettle|h|0.6|||||||2
Stachys hyssopifolia ambigua|hyssopleaf hedgenettle|h|0.8|||||||1
Stachys officinalis|Wood Betony|h|0.6|0.5|6|9||||1
Stachys palustris|Marsh Woundwort|h|1|0.4|7|9|8|10||3
Stachys sylvatica|Hedge Woundwort|h|0.9||7|8||||
Stanleya albescens|White Prince's Plume|h||||||||2
Stanleya elata|Panamint princesplume|h|1.5||6|6||||2
Stanleya pinnata|Prince's Plume|h|1|0.5|7|9||||2
Stanleya wrightii||h||||||||2
Staphylea bumalda||u|1.8||5|6|||d|1
Staphylea colchica|Bladdernut|s|4|4|5|6|||d|1
Staphylea emodi||s|3.5||5|6|||d|
Staphylea pinnata|Bladder Nut|s|4.5|4.5|5|6|9|11|d|3
Staphylea trifolia|American Bladder Nut|s|4||5|6|9|11|d|3
Stauntonia hexaphylla||l|10|7|4|4|||e|3
Stellaria alsine|Bog Stitchwort|h|0.3||5|6||||1
Stellaria dichotoma|American chickweed|h|0.3||7|8||||
Stellaria diversiflora||h|0.3|||||||1
Stellaria graminea|Lesser stitchwort|h|0.5|0.2|||||d|3
Stellaria jamesiana|tuber starwort|h|0.5|||||||3
Stellaria media|Chickweed|h|0.1|0.5||||||3
Stellaria neglecta|Greater Chickweed|h|0.1|||||||1
Stellaria nipponica||h|0.2||6|7||||1
Stellaria pubera|Star chickweed|h|0.2|0.2||||||3
Stellaria radians||h||||||||1
Stellaria sessiliflora||h|0.3|||||||1
Stellera chamaejasme||h|0.3||6|6||||
Stenocereus griseus|Cactaceae. Pitaya|u|7|3|||||e|3
Stenocereus stellatus|Joconostle cactus|s|2|1|||||e|3
Stenotaphrum secundatum|Buffalo Grass|g|0.2|0.1|||||e|
Stephanandra incisa|Laceshrub|s|2|3|6|6|||d|1
Stephanandra tanakae||s|3|3|6|7|||d|
Stephanomeria spinosa|Thorn Skeletonweed|h||||||||
Stevia rebaudiana|Stevia|h|0.5|||||||4
Stewartia pseudocamellia|Japanese Stewartia|c|15|8|7|8|||d|1
Stilbocarpa polaris||h|1.8|||||||2
Stillingia sylvatica|Queen's Delight|h|1|||||||
Stipa splendens|Chee Grass|h|1.8||5|7||||
Stipa tenacissima|Esparto Grass|h|1|||||||
Stipa vaseyi|Sleepy Grass|h|1.5|||||||
Stipa viridula|Green Needlegrass|h|1|||||||
Stipagrostis pungens|Drinn|h|1|0.2|||||e|3
Stratiotes aloides|Water Soldier|h|1|1|6|8||||
Streptanthus crassicaulis|Thickstem Wild Cabbage|h|0.8|||||||2
Streptanthus inflatus|Desert Candle|h|0.6|||||||3
Streptanthus pilosus|Hairy Wild Cabbage|h|1.2|||||||2
Streptopus amplexifolius|Wild Cucumber|h|1|0.3|5|7|9|10||4
Streptopus roseus|Scootberry|h|0.5|0.3|5|7|9|10||4
Streptopus streptopoides|Small twistedstalk|h|0.3||7|8||||3
Strophostyles umbellata|Pink fuzzybean|l|1|1||||||
Strychnos potatorum|Clearing Nut|c|12|12|||||d|2
Stuckenia pectinata|Sago Pondweed|h|1|||||||2
Stylophorum lasiocarpum||h|0.3|0.5|5|5||||
Stylosanthes biflora|Sidebeak pencilflower|h|0.5|0.5||||||
Stylosanthes guianensis|Estilo|h|1.2|1||||||
Styphelia adscendens||s|0.2||||||e|2
Styphelia triflora|Pink Fivecorner|s|1||6|8|||e|2
Styphelia viridis||s|1.2||||||e|2
Styrax japonica|Japanese Storax|u|8|6|6|6|10|10|d|2
Styrax officinalis|Storax Tree|s|5|2|6|6|||d|1
Styrax serrulatus||u|7||4|6||||
Suaeda australis|Seablite|h|0.3|||||||2
Suaeda californica|California Sea Blite|s|0.6||8|9|9|10||1
Suaeda corniculata||h|0.5||8|9|8|9||1
Suaeda depressa|Pursh seepweed|h|0.5||7|10|8|10||1
Suaeda fruticosa|Shrubby Seablite|s|1||7|10|8|10|e|2
Suaeda glauca||h|0.6||7|9||||1
Suaeda japonica||h|0.3|||||||1
Suaeda linearis|Southern Sea Blite|h|1||8|9|9|10||1
Suaeda maritima|Sea Blite|h|0.3||7|10|8|10||3
Suaeda nigra|Bush Seepweed|h|1.5||8|10||||1
Suaeda occidentalis|Western Seepweed|h|||7|10|8|10||1
Suaeda palmeri||h||||||||1
Suaeda salsa||h|0.5||7|10||||1
Succisa pratensis|Devil's Bit Scabious|h|0.4||7|10||||2
Swartzia bannia|Bannia|c|12|12|||||e|
Swartzia benthamiana|Wamara|c|20|20|||||e|
Swartzia grandifolia|Big leafed Swartzia|c|15|15|||||e|
Swartzia ingifolia|Swartzia|c|20|20|||||e|
Swartzia leiocalycina|Wamara|c|28|25|||||e|
Swartzia panacoco|Coracao-de-Negro|c|25|25|||||e|
Swertia bimaculata||h|0.6||9|9||||1
Swertia chirayita|Chiretta|h|1|0.5|9|10||||
Swertia japonica||h|0.2|||||||1
Swertia petiolata||h|0.6|0.4|7|8||||
Swietenia macrophylla|Big Leaf Mahogany|c|35|35|||||e|
Swietenia mahagoni|Mahogany|c|25|25|||||e|
Syagrus coronata|Licuri Palm|c|10|6|||||e|3
Sympholoma graveolens||h|0.2|||||||4
Symphoricarpos albus laevigatus|Snowberry|s|3|2|7|9|9|11|d|1
Symphoricarpos occidentalis|Wolfberry|s|1.8||6|7|9|11|d|1
Symphoricarpos orbiculatus|Coralberry|s|2|2|7|9|||d|1
Symphytum asperum|Prickly Comfrey|h|1.5|0.6|5|6||||3
Symphytum grandiflorum|Ground Cover Comfrey|h|0.4|0.6|4|5||||
Symphytum officinale|Comfrey|h|1.2|0.6|5|6||||3
Symphytum orientale|White comfrey|h|0.8|0.5|||||d|
Symphytum tuberosum|Tuberous comfrey|h|0.6|0.6|5|6||||2
Symphytum uplandicum|Comfrey|h|1.2|0.6|5|6||||3
Symplocarpus foetidus|Skunk Cabbage|h|0.5|0.5|2|4||||2
Symplocarpus renifolius||h|0.5||2|4||||1
Symplocos microcalyx||s|4||4|5|||e|1
Symplocos paniculata|Asiatic Sweetleaf|s|4|4|5|6|10|12|d|1
Symplocos sumuntia||u|6||2|10|||e|2
Symplocos tinctoria|Sweet Leaf|s|8||5|5|||e|2
Syncarpia glomulifera|Turpentine Tree|c|30|||||||
Synsepalum dulciferum|Miracle Berry|s|4|4|||||e|4
Synurus deltoides||h|1||7|10||||1
Synurus excelsus||h|1.8||9|10||||1
Synurus palmatopinnatifidus||h|1||9|10||||1
Synurus pungens||h|1.5||9|11||||1
Syringa josikaea|Hungarian Lilac|s|4||6|6|||d|
Syringa vulgaris|Lilac|s|6||5|5|||d|1
Syzygium aromaticum|Clove|c|20|20|||||e|4
Syzygium australe|Brush Cherry|s|3||||||e|4
Syzygium cumini|Jambolan|s|25|25|||||e|3
Syzygium jambos|Jambos|u|8|8|||||e|3
Syzygium paniculatum|Brush Cherry|s|5||||||e|1
Tabebuia rosea|Apamate|c|20|20|||||d|
Tabernaemontana hystrix|Tabernaemontana|u|5|5|||||e|
Tabernanthe iboga|Iboga|s|1.5|1.5|||||e|
Tacca leontopetaloides|Polynesian Arrowroot|h|1|1|||||e|4
Tachia guianensis|Tachia|s|3|3|||||e|
Tachigali rubiginosa|Tachigali|u|7.5|7.5|||||d|
Taenidia integerrima|Yellow pimpernel|h|0.6|0.4||||||
Tagetes erecta|African Marigold|h|1|0.4|7|7||||3
Tagetes filifolia|Irish Lace|h|0.4|||||||1
Tagetes lucida|Mexican Tarragon|h|0.8|0.4|8|9||||4
Tagetes micrantha|Licorice marigold|h|0.3|||||||
Tagetes minuta|Muster-John-Henry|h|1.2|0.6|10|10||||2
Tagetes patula|French Marigold|h|0.5|0.3|7|10||||2
Tagetes tenuifolia|Lemon Marigold|h|0.8|0.8||||||2
Talinum aurantiacum|Orange Flameflower|h|0.4||5|10||||1
Talinum fruticosum|Tahitian Spinach|h|0.5|0.4|||||e|3
Talipariti elatum|Blue Mahoe|c|25|25|||||e|
Talipariti tiliaceum|Beach Hibiscus|c|10|10|||||e|3
Talisia esculenta|Pitomba|c|10|10|||||d|4
Tamarindus indica|Tamarind|c|20|20|||||e|4
Tamarix africana|African tamarisk|u|7.5||||||d|
Tamarix anglica|English Tree|s|5||||||d|1
Tamarix aphylla|Athel Tamarisk|c|10||7|7|||d|1
Tamarix canariensis|Tamarisk|u|||||||d|1
Tamarix chinensis|Chinese Tamarisk|s|4.5||7|9|||d|
Tamarix gallica|Manna Plant|s|4|6|6|8|||d|1
Tamarix hispida|Kashgar Tree|s|1||9|9|||d|
Tamarix juniperina||u|7.5||||||d|
Tamarix parviflora|Small-Flowered Tamarisk|s|4.5||4|5|||d|
Tamarix ramosissima|Tamarisk|s|4.5|3|8|9|||d|1
Tamus communis|Black Bryony|l|3.5||5|7||||1
Tanacetum balsamita|Alecost|h|0.9|1|9|10||||3
Tanacetum cinerariifolium|Dalmation Pellitory|h|0.5|0.5|7|9||||
Tanacetum coccineum|Pyrethrum|h|0.6||7|8||||
Tanacetum parthenium|Feverfew|h|0.6|0.3|7|8||||2
Tanacetum vulgare|Tansy|h|1|1.5|8|9||||2
Taraxacum albidum||h|0.4||3|5||||2
Taraxacum bessarabicum||h||||||||1
Taraxacum brassicifolium||h||||||||1
Taraxacum formosanum||h||||||||1
Taraxacum heterolepis||h||||||||1
Taraxacum hondoense||h|0.3||3|5||||1
Taraxacum hybernum||h||||||||1
Taraxacum japonicum||h|0.2||3|5||||1
Taraxacum kok-saghyz|Rubber Dandelion|h|0.3|0.3|5|6||||1
Taraxacum laevigatum|Red-Seed Dandelion|h|0.2||4|6||||1
Taraxacum magellanicum||h|0.1|||||||1
Taraxacum megalorrhizon||h|0.2|||||||1
Taraxacum mongolicum||h|0.2|||||||1
Taraxacum obovatum|Obovate Leaved Dandelion|h|0.2|||||||2
Taraxacum officinale|Dandelion|h|0.5|0.3|4|5||||4
Taraxacum platycarpum||h|0.3||3|5||||1
Taraxacum pseudoalbidum||h||||||||1
Taraxacum sinicum||h||||||||1
Taraxacum tibetanum||h||||||||1
Taraxacum variegatum||h||||||||1
Tarchonanthus camphoratus|Camphor Bush|u|7||||||e|1
Taxodium distichum|Swamp Cypress|c|30|8|4|4|||d|
Taxus baccata|Yew|c|15|10|3|4|9|11|e|3
Taxus brevifolia|Pacific Yew|c|15||3|5|9|11|e|3
Taxus canadensis|Canadian Yew|u|1.5|1.5|||9|11|e|3
Taxus cuspidata|Japanese Yew|c|10|10|||9|11|e|3
Taxus x media|Anglojapanese Yew|s|6|6|||9|11|e|3
Tectona grandis|Teak|c|30|20|||||d|2
Telfairia occidentalis|Fluted Gourd|l|15|1|||||e|4
Telfairia pedata|Oysternut|l|20|1|||||e|4
Tellima grandiflora|Fringe Cups|h|0.6|1|7|8||||
Telopea speciosissima|Waratah|s|3|2|5|5|||e|1
Tephroseris integrifolia||h|1||6|7||||1
Tephroseris palustris|Marsh Fleawort|h|0.6||6|7||||1
Tephrosia candida|White Tephrosia|s|3|3|||||d|
Tephrosia virginiana|Catgut|h|0.6||5|7||||
Tephrosia vogelii|Fish-poison-bean|s|3|3|||||e|
Terminalia arjuna|Arjuna|c|30|20|||||e|2
Terminalia bellirica|Beleric Myrobalan|c|35|35|||||d|2
Terminalia catappa|Indian Almond|c|30|35|||||d|4
Terminalia chebula|Black Myrobalan|c|25|25|||||e|3
Terminalia ferdinandiana|Billy Goat Plum|c|10|10|||||d|4
Terminalia ivorensis|Black Afara|c|30|30|||||d|
Terminalia kaernbachii|Okari Nut|c|20|20|||||d|5
Terminalia sambesiaca||c|32|32|||||e|
Terminalia superba|Shinglewood|c|40|40|||||d|
Ternstroemia japonica||s|3.5||6|7|||e|
Tetragonia implexicoma|Bower Spinach|h|0.5|2||||||3
Tetragonia tetragonioides|New Zealand Spinach|h|0.2|1|8|10|||e|3
Tetrapanax papyrifer|Rice Paper Plant|s|5|5|8|8|||e|1
Tetrastigma hemsleyanum||l|||5|6||||
Teucrium canadense|American Germander|h|1|0.5|7|8||||
Teucrium chamaedrys|Wall Germander|s|0.3|0.3|7|9|||e|1
Teucrium marum|Cat Thyme|s|0.3|0.3|7|9|||e|
Teucrium massiliense||s|1||7|9|||d|1
Teucrium polium||s|0.2|0.2|7|9|||d|1
Teucrium scordium|Water Germander|h|0.6||7|9||||
Teucrium scorodonia|Wood Sage|h|0.3|0.5|7|9||||1
Thalictrum actaeifolium||h|0.6|||||||1
Thalictrum aquilegiifolium||h|1|0.5|5|7||||1
Thalictrum collinum|Lesser meadow-rue|h||||||||
Thalictrum foliolosum||h|2.5|||||||
Thalictrum minus|Lesser Meadow Rue|h|1.5|||||||1
Thalictrum polycarpum|Meadowrue|h|1.8||4|6||||
Thalictrum simplex galioides||h|1|||||||
Thamnocalamus aristatus||s|6||||||e|2
Thamnocalamus spathaceus|Umbrella Bamboo|s|4|5|||||e|
Thamnocalamus spathiflorus||s|6||||||e|2
Thamnocalamus tessellatus|Bergbamboes|s|3.5||||||e|
Thapsia garganica|Drias Plant|h|1.2||7|8||||
Thaspium barbinode|Meadowparsnip|h|1.2|0.5||||||
Thaspium trifoliatum|Woodland parsnip|h|1.2|1.2||||||
Thaumatococcus daniellii|Sweet Prayer Plant|h|2|2|||||e|4
Thelesperma gracile|Hopi tea greenthread|h|0.8|||||||1
Thelesperma megapotamicum|Navajo Tea|h|0.5|||||||1
Thelesperma trifidum|Stiff greenthread|h|1||6|9||||1
Theligonum cynocrambe|Dog's Cabbage|h|0.1|0.3||||||1
Thelymitra longifolia||h|0.5||5|5||||1
Thelymitra pulchella||h|0.6|||||||1
Thelypteris noveboracensis|New York fern|h|0.5|0.5||||||
Thelypteris palustris|Marsh Fern|h|0.8|0.6|||||d|1
Theobroma cacao|Cacao|u|8|8|||||e|5
Theobroma glaucum||c|12|12|||||e|4
Theobroma grandiflorum|Cupuassu|c|10|10|||||e|4
Thermopsis lupinoides||h|0.3||6|8||||1
Thermopsis villosa|Aaron's rod|h|1.5|0.7||||||
Thespesia populnea|Portia Tree|c|10|12|||||e|3
Thespesia populneoides|Tulip Tree;  Portia Tree; Pacific Rosewood|c|10|10|||||e|3
Thladiantha dubia|Red Hailstone|l|2||7|8|9|10||1
Thlaspi arvense|Pennycress|h|0.6||5|7|7|9||2
Thlaspi perfoliatum|Pennycress|h|0.3||5|7|7|9||2
Thuja occidentalis|American Arbor-Vitae|c|15|5|4|5|||e|2
Thuja orientalis|Biota|c|15|5|||9|10|e|1
Thuja plicata|Western Red Cedar|c|60|12|3|4|||e|1
Thujopsis dolabrata|Hiba|c|20|10|4|5|||e|
Thymbra spicata||s|0.5||||||e|1
Thymus caespititius|Cretan Thyme|s|0.1|0.3|7|8|||e|2
Thymus camphoratus|Camphor Thyme|s|0.4||||||e|
Thymus capitatus|Headed Savory|s|0.3|0.3|7|9|||e|2
Thymus cilicicus|Cilician Thyme|s|0.2|0.4|7|8|||e|1
Thymus herba-barona|Caraway Thyme|s|0.1|0.3|7|8|||e|3
Thymus hirtus||s|||||||e|2
Thymus mastichina|Mastic Thyme|s|0.3|0.6|7|8|||e|2
Thymus pannonicus|Eurasian thyme|h|0.2|||||||2
Thymus piperella|Spanish Pepper Thyme|s|0.2|||||||3
Thymus praecox|Mother of thyme|s|0.1|0.3|||||e|2
Thymus praecox arcticus|Wild Thyme|s|0.1|0.3|5|8|||e|3
Thymus pseudolanuginosus|Woolly Thyme|s|0.1|1|7|8|||e|2
Thymus pulegioides|Broad-Leaved Thyme|s|0.2||7|8|||e|2
Thymus quinquecostatus||s|0.1|0.5|||||e|2
Thymus serpyllum|Wild Thyme|s|0.1|0.3|7|8|||e|4
Thymus vulgaris|Common Thyme|s|0.2|0.3|6|8|||e|4
Thymus x citriodorus|Lemon Thyme|s|0.1|0.3|7|8|||e|4
Thymus zygis||s|0.3||||||e|2
Thyrsostachys siamensis|Monastery Bamboo|s|10|4|||||e|4
Thysanolaena latifolia|Asian Broom Grass|h|3|3|||||e|
Thysanotus baueri||h|0.2|||||||
Thysanotus exiliflorus||h|0.2|||||||
Thysanotus patersonii|Twining Fringed Lily|l|1|||||||1
Thysanotus tuberosus|Fringed Lily|h|0.2||6|6||||1
Tiarella cordifolia|Foamflower|h|0.2|0.5|4|6|||e|
Tieghemella africana|Douka|c|45|30|||||e|3
Tieghemella heckelii|Baku|c|50|40|||||e|4
Tigridia pavonia|Tiger Flower|t|0.6|0.1|6|10||||3
Tilia americana|American Basswood|c|25|12|7|7|||d|3
Tilia amurensis||c|30||||||d|3
Tilia caroliniana|Carolina Basswood|c|20||7|7|||d|3
Tilia chinensis||c|25||6|7|||d|3
Tilia cordata|Small Leaved Lime|c|30|12|6|7|||d|5
Tilia heterophylla|White Basswood|c|30||7|7|||d|3
Tilia japonica|Japanese Lime|c|20||6|7|||d|3
Tilia mongolica|Mongolian Lime|c|15|12|6|7|||d|3
Tilia oliveri||c|15|8|6|6|||d|3
Tilia platyphyllos|Large Leaved Lime|c|30|20|6|7|||d|5
Tilia tomentosa|Silver Lime|c|25|20|7|8|||d|3
Tilia tuan||c|16||6|7|||d|3
Tilia x europaea|Linden|c|35|15|7|7|||d|5
Tilingia ajanensis|false snowparsley|h|0.2|||||||1
Tilingia holopetala||h|0.6|||||||1
Tinospora cordifolia|Kanda Amrta|l|15|0.3|||||d|2
Tinospora crispa|Patawali|l|10|0.3|||||d|
Tinospora sagittata||l|20||5|5|||e|
Tithonia diversifolia|Mexican Sunflower|h|3|1||||||
Tolmiea menziesii|Youth On Age|h|0.6|0.5|5|6|||e|1
Toona ciliata|Mountain Cedar|c|30|30|||||d|2
Toona sinensis|Chinese Cedar|c|20|8|7|7|||d|3
Toona sureni|Suren|c|35|35|||||d|2
Tordylium apulum|Roman Pimpernel|h||||||||1
Torilis japonica|Upright Hedge Parsley|h|1||7|8||||2
Torilis nodosa|Knotted Hedge-Parsley|h|0.5|||||||2
Torreya californica|California Nutmeg|c|15|8|5|5|9|11|e|3
Torreya fargesii||c|20||4|5|10|11|e|2
Torreya grandis|Chinese Nutmeg Tree|c|25||4|4|10|11|e|2
Torreya jackii||c|10||4|5|10|11|e|2
Torreya nucifera|Kaya|c|20|10|||9|11|e|5
Torreya yunnanensis|Yunnan Nutmeg Yew|c|15||||10|11|e|2
Touchardia latifolia|Olona|s|2|||||||
Toxicodendron sylvestre|Yame-haze|c|10|8|||||d|
Toxicodendron vernicifluum|Lacquer Tree|c|15|10|7|7|||d|
Trachelospermum asiaticum|Japanese Star Jasmine|l|6|6|7|8|||e|1
Trachelospermum jasminoides|Star Jasmine|l|6|6|7|8|||e|
Trachomitum lancifolium|Lance leaved Dogbane|h|3|0.4||||||
Trachomitum sarmatiense|Sarmatian Dogbane|h|1.2|0.3||||||
Trachomitum scabrum|Kendry|h|2|0.4||||||
Trachycarpus fortunei|Chusan Palm|c|12|2|8|9|||e|2
Trachycarpus martianus||c|12|2|8|9|||e|2
Trachymene glaucifolia|Wild Carrot|h|1|||||||1
Trachymene incisa||h|0.5|||||||2
Trachyspermum ammi|Ajowan caraway|h|0.6|0.4|7|8||||2
Trachystemon orientalis|Oriental Borage|h|0.4|||||||3
Tradescantia virginiana|Spiderwort|h|0.4||6|10||||2
Tragopogon coloratus||h|0.5|||||||1
Tragopogon crocifolius||h|0.8||7|7||||2
Tragopogon cupani||h|0.8|||||||2
Tragopogon dubius|Yellow Salsify|h|1||5|5||||3
Tragopogon gracilis||h|0.2|||||||1
Tragopogon hispanica||h||||||||2
Tragopogon porrifolius|Salsify|h|0.6||6|8|7|9||3
Tragopogon pratensis|Goat's Beard|h|0.6||6|7||||3
Trapa bicornis|Ling|h||||||||4
Trapa incisa||h||||||||1
Trapa japonica||h||||||||1
Trapa natans|Water Chestnut|h|||6|7||||4
Treculia africana|African Breadfruit or Breadnut|c|30|30|||||e|4
Trema orientalis|Charcoal Tree|c|12|12|||||e|1
Tribulus terrestris|Caltrop|h|0.6||4|8||||1
Trichanthera gigantea|Giant trichanthera|u|5|4|||||d|2
Trichilia dregeana|Cape Mahogany|c|25|25|||||e|4
Trichilia emetica|Banket mahogany|c|15|15|||||e|2
Trichosanthes cucumerina anguina|Snake Gourd|l|5||7|9|9|10||2
Trichosanthes kirilowii|Chinese Cucumber|l|6||7|9|9|10||2
Trichosanthes kirilowii japonica||l|6||7|9||||3
Trichosanthes multiloba||l|||7|9||||2
Trichosanthes ovigera|Japanese Snake Gourd|l|||7|9|9|10||2
Tricyrtis hirta|Toad Lily|h|0.8|0.5|9|10||||1
Tricyrtis latifolia||h|0.6||6|7||||1
Tricyrtis macropoda||h|0.7||7|8||||1
Trientalis europaea|Chickweed Wintergreen|h|0.3||6|7||||
Trifolium bifidum|Piñole Clover|h|0.5|||||||2
Trifolium ciliatum|Foothill Clover|h|0.5|||||||2
Trifolium cyathiferum|Cup Clover|h|0.5|||||||1
Trifolium dichotomum|Branched Indian Clover|h|0.6|||||||2
Trifolium dubium|Suckling Clover|h|0.5||5|10||||
Trifolium fimbriatum|Springbank Clover|h|1|1||||||3
Trifolium fucatum|Sour Clover|h|0.6|||||||2
Trifolium fucatum virescens||h|0.6|||||||2
Trifolium gracilentum|Pin-Point Clover|h|0.6|||||||2
Trifolium hybridum|Alsike Clover|h|0.6||6|9||||2
Trifolium incarnatum|Crimson Clover|h|0.5||5|9|7|10||2
Trifolium lupinaster|Lupine clover|h|0.5||7|10||||1
Trifolium macrocephalum|Bighead Clover|h|0.3|||||||1
Trifolium microcephalum|Smallhead Clover|h|0.6|||||||1
Trifolium obtusiflorum|Clammy Clover|h|1|||||||2
Trifolium ornithopodioides|Birdsfoot Fenugreek|h|0.2||5|9||||1
Trifolium pratense|Red Clover|h|0.6|0.6|5|9|7|10||3
Trifolium repens|White Clover|h|0.1|1|6|9|||e|3
Trifolium subterraneum|Subterranean Clover|h|0.2|||||||1
Trifolium tridentatum|Tomcat Clover|h|0.6|||||||2
Trifolium variegatum|Whitetip Clover|h|1|||||||1
Trifolium wormskioldii|Cow clover|h|1|||||||3
Triglochin maritima|Sea Arrow Grass|h|0.6||7|9|8|10||2
Triglochin palustris|Marsh Arrow Grass|h|0.5||6|8||||2
Triglochin procera|Water Ribbons|h|0.6|||||||1
Trigonella caerulea|Sweet Trefoil|h|0.6||7|8||||1
Trigonella corniculata|cultivated fenugreek|h|0.6|||||||1
Trigonella foenum-graecum|Fenugreek|h|0.6|0.4|6|8|8|9||4
Trigonella suavissima|Sweet Fenugreek|h|0.3|||||||2
Trigonotis icumae||h|0.2||6|7||||1
Trigonotis peduncularis||h|0.2|||||||1
Trigonotis radicans||h|0.2||6|8||||1
Trilisa odoratissima|Vanilla Plant|h|1||9|9||||1
Trillium erectum|Beth Root - Indian Balm|h|0.4|0.3|5|6||||2
Trillium grandiflorum|White Trillium|h|0.4|0.3|4|6||||1
Trillium kamtschaticum||h|0.3||6|7|8|8||1
Trillium ovatum|Wakerobin|h|0.4|0.2|5|6||||1
Trillium pendulum||h|0.3|||||||
Trillium sessile|Toadshade|h|0.4|0.4|5|6||||2
Trillium smallii||h|0.4||4|6||||1
Trillium tschonoskii||h|0.2||4|6||||1
Trillium undulatum|Painted Trillium|h|0.2|0.2|5|6||||1
Triodia irritans|Porcupine Grass|h|0.3|||||||
Triosteum perfoliatum|Wild Coffee|h|1|0.6|6|7||||1
Triphasia trifolia|Lime Berry|s|3||||||e|2
Triplochiton scleroxylon|Arere|c|40|25|||||d|2
Tripsacum dactyloides|Sesame Grass|h|2.5|1|8|9||||2
Tripterygium wilfordii||l|12||9|9|||d|
Trisetum spicatum|Spike Trisetum|h|0.3|||||||1
Triteleia grandiflora|Wild Hyacinth|t|0.7||5|7||||4
Triteleia hyacinthina|Hyacinth Brodiaea|t|0.7|0.1|5|8||||3
Triteleia ixioides|Pretty Face|t|0.6|0.1|5|8||||3
Triteleia laxa|Grassnut|t|0.5|0.1|6|6||||4
Triteleia peduncularis|Longray Tripletlily|t|0.3|0.1|6|7||||3
Triticosecale spp|Triticale|h|1||7|8|8|9||3
Triticum aestivum|Bread Wheat|h|1.5||6|7|8|9||4
Triticum aestivum compactum|Club Wheat|h|0.6||6|7|8|9||2
Triticum aestivum macha|Makha Wheat|h|||6|7|8|9||2
Triticum aestivum spelta|Spelt Wheat|h|1||6|7|8|9||4
Triticum aestivum sphaerococcum|Shot Wheat|h|||6|7|8|9||2
Triticum bicorne||h|||6|7|8|9||2
Triticum georgicum||h|||6|7|8|9||2
Triticum monococcum|Einkorn|h|1||6|7|8|9||3
Triticum monococcum aegilopoides|Wild Einkorn|h|1||6|7|8|9||2
Triticum sovieticum||h|||6|7|8|9||2
Triticum timopheevii|Sanduri|h|||6|7|8|9||2
Triticum turgidum|Rivet Wheat|h|1.5||6|7|8|9||4
Triticum turgidum carthlicum|Persian Wheat|h|||6|7|8|9||2
Triticum turgidum dicoccoides|Wild Emmer|h|1||6|7|8|9||2
Triticum turgidum dicoccon|Emmer|h|||6|7|8|9||3
Triticum turgidum durum|Durum Wheat|h|1||6|7|8|9||3
Triticum turgidum polonicum|Polish Wheat|h|1.3||6|7|8|9||3
Triticum turgidum turanicum|Khurasan Wheat|h|1.2||6|7|8|9||2
Triticum vavilovi|Vavilov's Wheat|h|||6|7|8|9||2
Tritonia crocata||t|0.5|0.1|5|6||||1
Trochocarpa clarkei||s|||||||e|1
Trochocarpa cunninghamii||s|1||||||e|2
Trollius europaeus|Globeflower|h|0.6|0.5|5|6||||
Tropaeolum brachyceras||l|1||6|6||||1
Tropaeolum leptophyllum||l|1.5||7|9||||2
Tropaeolum majus|Nasturtium|l|3.5|1.5|7|9|8|10||4
Tropaeolum minus|Dwarf Nasturtium|h|0.3|0.5|7|9|8|10||4
Tropaeolum patagonicum||h|0.2|||||||3
Tropaeolum sessilifolium||l|3||4|5||||3
Tropaeolum tricolorum||l|1.5||8|9||||2
Tropaeolum tuberosum|Mashua|l|2||6|10||||4
Tsuga canadensis|Canadian Hemlock|c|20|8|5|5|||e|1
Tsuga caroliniana|Carolina Hemlock|c|15|8|4|4|||e|1
Tsuga chinensis|Chinese Hemlock|c|45||4|4|||e|1
Tsuga heterophylla|Western Hemlock|c|70|15|4|5|||e|1
Tsuga mertensiana|Mountain Hemlock|c|45|10|4|4|||e|1
Tulbaghia alliacea|Society Garlic|t|0.3||6|9||||2
Tulbaghia violacea|Society Garlic|g|0.3|0.3|6|9|||e|4
Tulipa clusiana stellata||t|0.2||4|4||||1
Tulipa edulis||t|0.2||3|4||||2
Tulipa gesneriana|Tulip|t|0.5||4|5||||1
Tulipa montana||t|0.1||4|6||||1
Tulipa sylvestris|wild tulip|t|0.3||4|5||||
Tupeia antarctica|white mistletoe|s||||||||1
Turnera diffusa aphrodisiaca|Damiana|s|1|0.6|7|8|||d|1
Turraeanthus africanus|Avodire|c|25|25|||||e|
Turritis glabra|Tower Cress|h|0.6||5|7||||1
Tussilago farfara|Coltsfoot|h|0.2|1|2|4||||3
Tylophora ovata||l|5||5|8||||
Tylosema esculentum|Marama Bean|h|1|0.2|||||e|4
Typha angustifolia|Small Reed Mace|h|3|3|6|7||||5
Typha bungeana||h||||||||4
Typha davidiana||h|1||5|8|6|9||4
Typha domingensis|Southern Cattail|h|3|||||||4
Typha elephantina|Bora. Elephant grass|h|3|0.2|||||e|3
Typha glauca|Hybrid cattail|h|3|||||||4
Typha latifolia|Reedmace|h|2.5|3|6|8||||5
Typha laxmannii||h|1.5|||||||4
Typha minima||h|0.1||5|8|6|9||2
Typha orientalis|Broadleaf Cumbungi|h|3||5|8|6|9||4
Uapaca kirkiana|Wild Loquat|c|12|12|||||e|4
Ugni molinae|Uñi|s|2|1|5|7|8|10|e|5
Ulex europaeus|Gorse|s|1.5|1.5|||||d|1
Ulex parviflorus||s|1.5||8|10|||e|
Ullucus tuberosus|Olluco|h|0.3|||||||3
Ulmus alata|Winged Elm|c|15||5|5|||d|2
Ulmus americana|American Elm|c|25|25|5|5|||d|2
Ulmus davidiana|Japanese Elm|c|15||5|5|5|6|d|2
Ulmus glabra|Wych Elm|c|30|25|2|3|5|6|d|3
Ulmus japonica|Japanese Elm|c|35||3|5|4|5|d|2
Ulmus laciniata||c|10||4|5|||d|2
Ulmus macrocarpa||c|10||4|5|5|6|d|2
Ulmus parvifolia|Chinese Elm|c|18|18|9|10|10|11|d|2
Ulmus procera|English Elm|c|35|15|2|3|5|6|d|3
Ulmus pumila|Siberian Elm|c|15|12|4|4|5|5|d|2
Ulmus rubra|Slippery Elm|c|20|15|3|5|5|6|d|2
Ulmus thomasii|Rock Elm|c|30||4|4|||d|1
Ulmus villosa|Cherry Bark Elm|c|25||4|5|||d|1
Ulmus wallichiana||c|35||||||d|1
Umbellularia californica|California Laurel|c|25|10|4|4|10|11|e|4
Umbilicus rupestris|Pennywort|h|0.3||6|8|||e|3
Uncaria guianensis|Cat's Claw|l|30|0.5|||||e|2
Uncaria rhynchophylla||l||||||||
Uncaria tomentosa|Cat's Claw|l|25|0.5|||||e|2
Uniola paniculata|Sea Oats|h|2.5||7|8||||2
Urceola micrantha||l|50||4|6|||e|
Urera baccifera|Nettle Tree|s|4|4|||||e|
Urginea maritima|Sea Squill|t|1|0.3|9|10||||
Urochloa mosambicensis|Sabi grass|h|1.2|0.1||||||2
Urospermum dalechampii|Smooth golden fleece|h|0.5|0.6||||||1
Urospermum picroides|Prickly Goldenfleece|h|0.5|||||||2
Urtica angustifolia||h|1.5||6|8||||3
Urtica breweri|Stinging nettle|h|1||6|8||||3
Urtica californica|Stinging Nettle|h|1.8|||||||2
Urtica cannabina||h|1.5||7|8||||3
Urtica dioica|Stinging Nettle|h|1.2|1|5|10||||5
Urtica gracilis|Stinging Nettle|h|1.5||6|8||||3
Urtica holosericea|Stinging Nettle|h|2.5||6|8||||3
Urtica hyperborea||h|0.3||6|7||||3
Urtica incisa|Scrub Nettle|h|1.8|||||||3
Urtica laetevirens||h|1||6|8||||3
Urtica lyallii|Stinging Nettle|h|1.2||6|8||||3
Urtica parviflora||h|0.5||5|6||||3
Urtica pilulifera|Roman Nettle|h|0.6||6|9||||3
Urtica platyphylla||h|1.8|||||||3
Urtica procera|Stinging Nettle|h|1.5||6|8||||3
Urtica serra|California nettle|h|1.5||6|8||||3
Urtica thunbergiana||h|0.8||7|9||||3
Urtica urens|Annual Nettle|h|0.6||6|9||||3
Utricularia vulgaris|Bladderwort|h|||7|8||||1
Uvularia grandiflora|Fairybells|h|0.3|0.3|5|6||||
Uvularia perfoliata|Bellwort|h|0.4|0.3|5|6||||2
Uvularia sessilifolia|Bellwort|h|0.3|0.3|5|6||||2
Vaccaria hispanica|Cow Cockle|h|0.6||7|8|8|9||1
Vaccinium alaskaense|Alaska Blueberry|s|1.8||||||d|2
Vaccinium amoenum|Large-Cluster Blueberry|s|4||5|6|||d|2
Vaccinium angustifolium|Low Sweet Blueberry|s|0.2||5|6|7|7|d|3
Vaccinium angustifolium laevifolium|Low Sweet Blueberry|s|0.6|0.7|||||d|3
Vaccinium arboreum|Farkleberry|u|5||7|8|9|10|e|2
Vaccinium arbuscula|Dwarf bilberry|s|0.6||||||d|1
Vaccinium arctostaphylos|Caucasian Whortleberry|s|3|2|5|7|9|9|d|3
Vaccinium ashei|Rabbiteye Blueberry|s|5||||||d|2
Vaccinium australe|Northern Blueberry|s|1.5|1.5|||||d|4
Vaccinium bracteatum|Sea Bilberry|s|1||||||e|1
Vaccinium brittonii||s|2||||||d|1
Vaccinium caesariense|New Jersey blueberry|s|1.5||||||d|2
Vaccinium caespitosum|Dwarf Bilberry|s|0.3||||||d|3
Vaccinium ciliatum||s|2||6|7|||d|1
Vaccinium constablaei|Hillside Blueberry|s|1||6|6|8|8|d|3
Vaccinium corymbosum|High-Bush Blueberry|s|2|2|5|6|8|8|d|4
Vaccinium crassifolium|Creeping Blueberry|s|0.1|1|5|6|||e|3
Vaccinium cylindraceum||s|3|2|6|6|9|10|d|2
Vaccinium darrowii|Darrow's blueberry|s|||||||d|1
Vaccinium deliciosum|Alpine Blueberry|s|0.3||5|6|||d|3
Vaccinium duclouxii||s|3||6|6|8|11|d|3
Vaccinium elliottii|Elliott's blueberry|s|4||5|5|||d|1
Vaccinium erythrocarpum|Southern Mountain Cranberry|s|1.5||6|6|||d|3
Vaccinium formosum|Swamp Highbush Blueberry|s|4||||||d|3
Vaccinium fuscatum|Black Highbush Blueberry|s|3.5||3|5|||d|3
Vaccinium hirsutum|Hairy Huckleberry|s|||5|6|||d|3
Vaccinium hirtum||s|1||||9|10|d|1
Vaccinium japonicum||s|0.7||7|7|9|10|d|2
Vaccinium koreanum||s|||||||d|1
Vaccinium leucanthum||s|||||||d|1
Vaccinium macrocarpon|American Cranberry|s|0.2|2|6|8|8|10|e|3
Vaccinium melanocarpum|Georgia Blueberry|s|1.2||5|6|||d|2
Vaccinium membranaceum|Mountain Huckleberry|s|1||6|7|||d|3
Vaccinium modestum||s|0.2|0.5|6|9|8|10|d|3
Vaccinium mortinia|Mortiño|s|2|1|6|6|||e|2
Vaccinium myrsinites|Florida Evergreen Blueberry|s|0.5|1|5|6|||e|2
Vaccinium myrtilloides|Sourtop Blueberry|s|0.6||5|5|||d|3
Vaccinium myrtillus|Bilberry|s|0.2|0.3|4|6|7|9|d|4
Vaccinium neglectum|Deerberry|s|1.5||5|5|||d|2
Vaccinium nummularia||s|0.3|0.5|4|5|8|9|e|2
Vaccinium occidentale|Western Blueberry|s|||||||d|2
Vaccinium oldhamii||s|3.5||6|6|8|10|d|2
Vaccinium ovalifolium|Black Huckleberry|s|3||6|6|||d|3
Vaccinium ovatum|Evergreen Huckleberry|s|2.5||4|5|10|12|e|3
Vaccinium oxycoccos|Small Cranberry|s|0.1|1|6|8|||e|4
Vaccinium padifolium|Madeiran Whortleberry|s|2.5||6|6|||d|2
Vaccinium parvifolium|Red Bilberry|s|1.8|1.8|5|6|||d|3
Vaccinium praestans|Kamchatka Bilberry|s|0.2|0.3|6|6|||d|4
Vaccinium salicinum||s|||||||d|2
Vaccinium scoparium|Grouseberry|s|0.2||5|5|||d|2
Vaccinium simulatum|upland highbush blueberry|s|1||||||d|2
Vaccinium smallii||s|1.5||6|6|||d|1
Vaccinium sprengelii||s|3||5|6|||e|1
Vaccinium stamineum|Deerberry|s|3||5|6|||d|3
Vaccinium tallapusae||s|||||||d|1
Vaccinium tenellum|Small-Cluster Blueberry|s|0.3||||||d|1
Vaccinium uliginosum|Bog Bilberry|s|0.8||||||d|3
Vaccinium vacciniaceum||s|0.5||5|5|||e|1
Vaccinium vacillans|Dryland Blueberry|s|1.2||5|5|||d|3
Vaccinium virgatum|Rabbit-Eye Blueberry|s|1||5|6|||d|1
Vaccinium vitis-idaea|Cowberry|s|0.3|1|5|6|8|10|e|3
Vachellia constricta|Mescat Acacia|u|5|||||||2
Vachellia karroo|Cape Thorn Tree|c|10|12|||||e|2
Vachellia nilotica|Gum Arabic Tree|c|10|12|||||e|2
Vachellia seyal|Shittim Wood|c|10|12|||||e|2
Vachellia tortilis|Umbrella Thorn|c|15|15|||||e|2
Vachellia vernicosa|Sticky Acacia|s|2|||||||1
Valeriana amurensis||h||||||||1
Valeriana capitata|Valerian|h|0.6|||||||1
Valeriana celtica||h|0.3||5|7||||1
Valeriana ciliata|Tobacco Root|h|0.8|||||||1
Valeriana dioica|Marsh Valerian|h|0.3||5|6||||1
Valeriana fauriei||h|1|||||||
Valeriana hardwickii||h|1.5|||||||
Valeriana jatamansi|Indian Valerian|h|0.5|||||||
Valeriana obovata|Tobacco Root|h|1.2|||||||2
Valeriana occidentalis|western valerian|h|1|||||||1
Valeriana officinalis|Valerian|h|1.5|1|6|8|7|9||2
Valeriana phu||h|0.4|0.4|8|8||||2
Valeriana sambucifolia||h|1.5||6|8|7|9||2
Valeriana sitchensis|American Valerian|h|1.2|||||||1
Valeriana toluccana||h||||||||2
Valeriana uliginosa|Mountain Valerian|h|1|||||||
Valerianella carinata|Keeled-Fruited Cornsalad|h|0.3|||||||2
Valerianella chenopodifolia||h|0.6|||||||2
Valerianella eriocarpa|Italian Corn Salad|h|0.4||6|7||||3
Valerianella locusta|Corn Salad|h|0.3||4|6||||4
Valerianella radiata|Beaked Cornsalad|h|0.6|||||||2
Vallisneria americana|Water Celery|h|||7|9|||e|1
Vallisneria spiralis|Eel Grass|h|||6|10|||e|1
Vangueria infausta|African medlar|s|5|5|||||d|4
Vanilla planifolia|Vanilla|l|15|0.3|||||e|4
Vasconcellea x heilbornii|Babaco|u|2|1.5|||||e|4
Vateria indica|White Dammar|c|40|30|||||e|3
Veratrum album|White Hellebore|h|1.5|0.6|7|8||||
Veratrum californicum|California False Hellebore|h|2.5|0.6|8|9||||
Veratrum maackii parviflorum||h|1||7|8||||1
Veratrum nigrum|Black Hellebore|h|1.5|0.6|8|9||||
Veratrum viride|Indian Poke|h|2||7|8||||1
Verbascum blattaria|Moth Mullein|h|1||6|10||||
Verbascum densiflorum|Mullein|h|1.2|0.6|7|8||||
Verbascum lychnitis|White Mullein|h|1|0.6|7|8||||
Verbascum nigrum|Dark Mullein|h|1|0.6|6|10||||
Verbascum phlomoides|Wooly Mullein|h|1.2||6|9||||
Verbascum pulverulentum|Hoary Mullein|h|1.8||7|8||||
Verbascum thapsus|Great Mullein|h|1.8||6|8||||1
Verbena hastata|American Blue Vervain|h|1.5|0.6|7|8||||1
Verbena officinalis|Vervain|h|0.6|0.5|7|9||||1
Verbena stricta|Hoary Vervain|h|1||7|8||||1
Verbena urticifolia|White Vervain|h|0.3|||||||
Vernicia fordii|Tung Tree|u|7|5|||||e|1
Vernicia montana|Abrasin oil tree|c|12|10|||||e|
Vernonia glauca|Ironweed|h|1.5||7|8||||
Vernonia noveboracensis|New York ironweed|h|2|1||||||
Veronica agrestis|Field Speedwell|h|0.1|||||||1
Veronica americana|American Brooklime|h|0.1|1|7|8||||2
Veronica anagallis-aquatica|Water Speedwell|h|0.3||6|8||||2
Veronica arvensis|Corn Speedwell|h|0.2||3|10||||
Veronica beccabunga|Brooklime|h|0.6||5|9||||1
Veronica catenata||h||||||||1
Veronica chamaedrys|Germander Speedwell|h|0.5||3|7||||1
Veronica hederifolia|Ivy-Leaf Speedwell|h|0.5||4|5||||
Veronica longifolia|Garden Speedwell|h|1|0.3|7|9||||1
Veronica officinalis|Common Speedwell|h|0.1|0.3|5|8||||1
Veronica peregrina|Necklace Weed|h|0.2||4|7||||
Veronica polita|Gray field speedwell|h|0.3||3|10||||2
Veronica scutellata|Marsh Speedwell|h|0.1|0.3|6|8||||1
Veronica spuria|bastard speedwell|h|0.5||6|7||||1
Veronica undulata|Undulate speedwell|h|1||5|9||||1
Veronicastrum axillare||h|1.8||7|8||||
Veronicastrum sibiricum|Blackroot|h|0.8||7|9||||
Veronicastrum virginicum|Beaumont's Root|h|1.2|0.5|7|8||||
Vesper multinervatus|Purplenerve Wavywing|h|0.3|||||||3
Vetiveria zizanioides|Vetiveria|h|1.6|1.6|||||e|2
Viburnum betulifolium||s|3||||||d|2
Viburnum cassinoides|Withe Rod|s|2.5||6|6|10|10|d|3
Viburnum cordifolium|Viburnum|u|6||||||d|1
Viburnum corylifolium||s|3||6|6|||d|1
Viburnum cotinifolium||s|3.5||6|6|10|10|d|3
Viburnum cylindricum||s|5||7|9|||e|1
Viburnum dentatum|Arrow Wood|s|4.5||7|8|||d|2
Viburnum dilatatum|Linden Viburnum|s|3|2|6|6|||d|3
Viburnum edule|Mooseberry|s|2.5||6|6|10|10|d|3
Viburnum erosum|Viburnum|s|1.8||5|5|||d|2
Viburnum erubescens||s|5||7|7|10|10|d|2
Viburnum erubescens gracilipes||s|5||7|7|10|10|d|2
Viburnum farreri|Culver's root|s|3|2.5|11|2|5|5|d|3
Viburnum foetens||s|3|3|1|3|||d|3
Viburnum fordiae||s|||||||d|1
Viburnum furcatum||s|3.5||5|5|10|10|d|1
Viburnum grandiflorum|Cranberry bush|s|2|2|1|3|||d|3
Viburnum japonicum||s|1.8||6|6|||e|2
Viburnum lantana|Wayfaring Tree|s|5|4|5|6|7|9|d|1
Viburnum lantanoides|Hobbleberry|s|3||5|6|9|10|d|3
Viburnum lentago|Sheepberry|u|9|5|5|6|9|10|d|4
Viburnum mongolicum||s|2||4|6|||d|1
Viburnum mullaha||s|3||6|6|||d|2
Viburnum nudum|Smooth Withe Rod|s|4.5||6|6|10|10|d|3
Viburnum odoratissimum|Sweet Viburnum|s|5|5|7|8|||e|1
Viburnum opulus|Guelder Rose|s|5|5|6|7|9|10|d|3
Viburnum phlebotrichum||s|2.5||5|5|||d|1
Viburnum plicatum|Japanese Snowball|s|4|4|6|7|10|11|d|1
Viburnum prunifolium|Stagberry|u|7.5|5|6|6|10|10|d|2
Viburnum rufidulum|Southern Black Haw|s|12||6|6|8|10|d|3
Viburnum sempervirens||s|5||||||e|1
Viburnum setigerum|Tea-Leaf Viburnum|s|3.5||5|5|||d|2
Viburnum sieboldii|Siebold's arrowwood|s|4|6|5|6|||d|1
Viburnum suspensum|Viburnum|s|3.5||3|3|||e|1
Viburnum tinus|Laurustinus|s|3.5|3.5|12|2|||e|
Viburnum trilobum|American Cranberry|s|3||6|6|7|9|d|3
Viburnum veitchii||s|1.5||5|6|||d|2
Viburnum wrightii||s|3||5|6|8|8|d|1
Viburnum wrightii hessei||s|2||5|6|8|8|d|1
Viburnum x bodnantense|Bodnant Viburnum|s|3|2.5|1|3|||d|2
Viburnum x juddii|Judd viburnum or Judd's viburnum|s|1|1.5|4|5|||d|
Vicia americana|American Vetch|h|1|1|7|7||||2
Vicia amoena||h|1||4|6||||1
Vicia amurensis||h|1.5||6|8||||1
Vicia articulata|One-Flower Vetch|h|0.6|||||||1
Vicia benghalensis|Purple Vetch|h|0.6|||||||
Vicia caroliniana|Carolina vetch|h|0.6|0.6||||||
Vicia cracca|Tufted Vetch|l|1.8||5|8|7|9||1
Vicia ervilia|Bitter Vetch|h|0.6|||||||1
Vicia faba equina|Horsebean|h|1||5|8|7|9||3
Vicia faba major|Broad Bean|h|1||5|8|7|9||4
Vicia faba minuta|Tick Bean|h|1||5|8|7|9||3
Vicia gigantea|Giant Vetch|h|1|||||||2
Vicia grandiflora kitaibeliana|large yellow vetch|h||||||||2
Vicia heptajuga||h||||||||1
Vicia hirsuta|Hairy Tare|h|0.5||5|8|7|9||2
Vicia hirticalycina||h||||||||1
Vicia japonica||h|1.5||6|8|8|9||1
Vicia monantha|Hard Vetch|h||||||||2
Vicia narbonensis|French Vetch|h|1|||||||2
Vicia nipponica||h|0.8|||||||1
Vicia noeana||h|0.6|||||||1
Vicia pisiformis|Pea Vetch|h|1.8|||||||1
Vicia pseudo-orobus||h|1.5||6|9||||1
Vicia sativa|Winter Tares|l|1.2||5|9|7|9||3
Vicia sativa leucosperma|Winter Tares|l|1.2||5|9|7|9||3
Vicia sepium|Bush Vetch|l|1||6|8||||1
Vicia sylvatica|Wood vetch|l|1.5|0.3|||||d|3
Vicia tenuifolia|Fine-Leaved Vetch|h||||||||1
Vicia tetrasperma|Smooth Tare|h|0.6|||||||1
Vicia tridentata||h||||||||1
Vicia unijuga|Two-Leaf Vetch|h|0.5|0.4|7|8||||1
Vicia venosa||h|0.8||7|9||||1
Vicia villosa|Large Russian Vetch|l|1.8||6|9||||1
Vigna angularis|Adzuki Bean|h|0.8|0.2||||||4
Vigna hosei|Sarawak Bean|l|1|0.2||||||
Vigna mungo|Black Gram|h|1|0.2||||||4
Vigna radiata|Mung Bean|h|0.8|0.2||||||4
Vigna unguiculata cylindrica|Jerusalem Pea|h|0.5||7|9|8|10||2
Vigna unguiculata unguiculata|Black-Eyed Pea|l|4|0.2||||||4
Viguiera multiflora|Goldeneye|h|1||7|8||||1
Vinca major|Greater Periwinkle|s|0.5|1|4|6|||e|
Vinca minor|Lesser Periwinkle|s|0.2|1|4|5|||e|
Vincetoxicum hirundinaria|Swallow Wort. white swallow-wort|h|1||5|5||||
Viola acuminata||h|0.3||5|6||||2
Viola adunca|Western Dog Violet|h|0.1||4|5||||3
Viola biflora|Twoflower Violet|h|0.2|0.2|5|6||||3
Viola brevistipulata||h|0.3|||||||2
Viola canadensis|Canada Violet|h|0.4|0.3|4|7||||3
Viola canina|Dog Violet|h|0.4||7|8||||3
Viola collina||h|0.1||3|5||||2
Viola cornuta|Horned Violet|h|0.2|0.2|7|8|||e|3
Viola cucullata|Marsh Blue Violet|h|0.2|0.2|5|7||||3
Viola diffusa||h|0.1||3|5||||2
Viola epipsila|Dwarf Marsh Violet|h|0.1|||||||3
Viola esculenta|Salad violet|h||||||||
Viola glabella|Stream Violet|h|0.1|0.2|4|5||||2
Viola grypoceras||h|0.3||4|5||||2
Viola japonica|Japanese violet|h|0.2||4|4||||3
Viola keiskei||h|0.2|||||||2
Viola labradorica|Labrador Violet|h|0.1|0.3|4|5|||e|3
Viola langsdorffii|Alaska Violet. Aleutian violet|h|0.1||4|5||||3
Viola mandshurica|Manchurian Violet|h|0.2||4|5||||3
Viola mirabilis|wonder violet|h|0.2||6|7||||3
Viola obtusa||h|0.1|||||||2
Viola odorata|Sweet Violet|h|0.1|0.5|2|4|||e|5
Viola palmata|Palmate Violet|h|0.1|||||||3
Viola patrinii|China violet|h|0.2||5|6||||3
Viola pedata|Bird's Foot Violet|h|0.1|0.1|5|6||||2
Viola pedunculata|Grass Pansy|h|||5|5||||2
Viola pinnata||h|0.1|||||||3
Viola prionantha||h|0.1||4|5||||2
Viola reichenbachiana||h|0.2||3|5||||2
Viola riviniana|Wood Violet|h|0.2||4|6||||3
Viola sempervirens|Redwood Violet|h|0.1||||||e|2
Viola sororia|Wooly Blue Violet|h|0.1||3|6||||3
Viola tokubuchiana||h|0.1||4|5||||2
Viola tricolor|Heartsease|h|0.2|0.2|4|9||||2
Viola vaginata||h||||||||2
Viola variegata||h|0.1||4|5||||2
Viola verecunda||h|0.3||4|5||||3
Viola violacea||h||||||||2
Viola x wittrockiana|Pansy|h|0.2|0.2|6|9||||2
Viola yezoensis|Chinese Violet|h|0.2|0.2|4|5||||3
Virola sebifera|Virola Nut. Red Ucuba. Pintri|c|25|20|||||d|
Viscum album|Mistletoe|s|1|1|2|4|11|12|e|1
Vitellaria paradoxa|Shea Butter Tree|c|15|15|||||d|4
Vitex agnus-castus|Agnus Castus|s|3|3|9|10|||d|2
Vitex cannabifolia||s|3||9|10|||d|
Vitex doniana|Black Plum|c|15|15|||||d|4
Vitex keniensis|Fulu|c|25|25|||||d|2
Vitex madiensis|Ekarukei|u|4|4||||||4
Vitex negundo|Huang Ping|s|3|3|9|10|||d|2
Vitex payos|Chocolate Berry|u|8|8||||||4
Vitex pinnata|Keleban|c|20|20|||||e|
Vitis acerifolia|Bush Grape|l|10||6|7|9|10|d|2
Vitis aestivalis|Summer Grape|l|20||6|7|9|10|d|3
Vitis aestivalis argentifolia|Summer Grape|l|25||6|7|9|10|d|3
Vitis aestivalis var. linsecomii|Post-Oak Grape|l|5||6|7|||d|2
Vitis amurensis|Amur River Grape|l|15||5|7|9|10|d|2
Vitis arizonica|Canyon Grape|l|5||6|7|9|10|d|2
Vitis baileyana|Graybark Grape|l|10||6|7|9|10|d|2
Vitis belaii|Grape|l|||6|7|9|10|d|4
Vitis berlandieri|Spanish Grape|l|10||6|7|8|9|d|3
Vitis californica|California Grape|l|9||6|7|9|10|d|2
Vitis cinerea|Sweet Winter Grape|l|||6|7|8|9|d|3
Vitis cinerea floridana|Currant Grape|l|||6|7|9|10|d|3
Vitis coignetiae|Crimson Glory Vine|l|20|20|6|7|9|10|d|2
Vitis cordifolia|Frost Grape|l|20||5|6|9|10|d|2
Vitis davidii|Spiny Vitis|l|15||6|7|9|10|d|2
Vitis flexuosa||l|8||6|7|9|10|d|2
Vitis girdiana|Valley Grape|l|12||6|7|9|10|d|2
Vitis labrusca|Northern Fox Grape|l|15||5|7|9|10|d|3
Vitis labruscana||l|15||6|7|9|10|d|3
Vitis lanata|Grape|l|||6|7|9|10|d|3
Vitis monticola|Sweet Mountain Grape|l|10||6|7|9|10|d|3
Vitis munsoniana|Bird Grape|l|||6|7|9|10|d|3
Vitis mustangensis|Mustang Grape|l|10||6|7|9|10|d|3
Vitis palmata|Red Grape|l|20||6|7|9|10|d|2
Vitis parvifolia||l|||6|7|9|10|d|2
Vitis riparia|Riverbank Grape|l|15||5|7|8|9|d|3
Vitis romanetii||l|10||6|7|9|10|d|2
Vitis rotundifolia|Muscadine Grape|l|25||6|7|9|10|d|4
Vitis rupestris|Sand Grape|l|2||5|6|9|10|d|3
Vitis saccharifera|Grape|l|||6|7|9|10|d|2
Vitis thunbergii||l|5||6|7|9|10|d|2
Vitis vinifera|Grape|l|15||5|7|9|10|d|5
Vitis vulpina|Frost Grape|l|25||6|7|9|10|d|3
Vitis x doaniana|Bush Grape|l|10||6|7|9|10|d|2
Vouacapoua americana|wacapou|c|25|25|||||e|
Waldsteinia fragarioides|Appalachian barren strawberry|h|0.2|3|||||e|
Waldsteinia ternata|Barren Strawberry|h|0.2|0.5|||||e|
Warburgia salutaris|Pepperbark Tree|u|8|8|||||e|2
Wasabia japonica|Japanese Horseradish|h|0.3|0.2|4|5||||4
Washingtonia filifera|Desert Fan Palm|c|12|12|7|8|11|1|e|2
Weigela coraeensis||s|5||6|6|||d|1
Weigela decora||s|5||5|6|||d|1
Weigela floribunda|Crimson weigela|s|2.5||5|6|||d|1
Weigela florida|Oldfashioned weigela|s|3|3|5|6|||d|
Weigela hortensis||s|5||5|6|||d|1
Weigela japonica||s|5||5|6|||d|
Weinmannia racemosa|Kamahi|c|25||6|7|||e|2
Wikstroemia japonica||s||||||||
Wikstroemia sikokiana||s|2||5|6|||d|
Willughbeia coriacea|Heaven fruit|l|30|0.2|||||e|2
Willughbeia edulis|Gedraphol|l|25|0.2|||||e|3
Wissadula periplocifolia|White velvetleaf|h|1|0.2|||||e|
Wisteria floribunda|Japanese Wisteria|l|8|8|6|7|9|10|d|2
Wisteria frutescens|American Wisteria|l|12||6|8|||d|1
Wisteria japonica||l|||7|8|||d|1
Wisteria sinensis|Chinese Wisteria|l|25|20|5|5|9|10|d|1
Wisteria venusta|Silky Wisteria|l|10|10|5|6|||d|1
Wisteria villosa||l|||4|5|||d|1
Withania somnifera|Ashwagandha - Indian Ginseng|s|1|0.5|||||e|1
Wittsteinia vacciniacea|Baw-Baw Berry|s|0.3|||||||1
Wolffia arrhiza|Least Duckweed|h|||||||e|4
Wolffia globosa|Khai Nam|h|||||||e|4
Woodfordia fruticosa|Fire-flame bush|s|5|5|||||e|2
Woodwardia areolata|Netted chain fern|h|0.3|0.3|||||d|
Woodwardia radicans|Chain Fern|h|1.8|0.6|||||e|
Woodwardia virginica|Virginia Chain Fern|h|0.4|0.4|||||d|
Wyethia amplexicaulis|Mulesears Wyethia|h|0.8||7|8||||3
Wyethia angustifolia|California Compass Plant|h|1||8|10||||2
Wyethia helianthoides|Sunflower Wyethia|h|||6|7||||3
Wyethia longicaulis|Humboldt Mulesears|h|0.5|||||||3
Wyethia mollis|Woolly Wyethia|h|1||7|8||||4
Wyethia robusta||h|0.6||8|10||||1
Xanthium commune|Canada cocklebur|h|1.5||7|10|8|10||1
Xanthium spinosum|Spiny Cocklebur|h|0.5||7|10||||
Xanthium strumarium|Cocklebur|h|0.8|0.4|7|10|8|10||1
Xanthoceras sorbifolium|Yellowhorn|s|6|2.5|5|6|9|10|d|3
Xanthorhiza simplicissima|Yellowroot|s|1|3|3|4|||d|
Xanthorrhoea australis|Grasstree|h|1|1|7|8|||e|2
Xanthostemon verdugonianus|Mangkono|c|30|25|||||e|
Xanthostemon verus|Iron Wood|c|10|10|||||e|
Xerophyllum tenax|Indian Basket Grass|h|1.2|2|7|8|||e|1
Xylosma japonica||c|25||8|9|||e|1
Xyris caroliniana|Carolina Yelloweyed Grass|h|1||6|9||||
Youngia chelidoniifolia||h|0.4|||||||1
Youngia denticulata||h|0.6|||||||1
Youngia japonica|Japanese Hawkweed|h|0.6|||||||1
Yucca aloifolia|Spanish Bayonet|u|7.5||5|6|9|9|e|3
Yucca angustissima|Narrowleaf yucca|s|0.4||6|7|||e|3
Yucca baccata|Spanish Bayonet|s|0.9||8|8|||e|4
Yucca brevifolia|Joshua Tree|u|9||6|6|9|9|e|3
Yucca constricta|Buckley's Yucca|h|1.5||7|8|||e|2
Yucca elata|Soap Tree|s|2|0.5|7|8|9|10|e|2
Yucca filamentosa|Spoonleaf Yucca|s|1.2|0.6|7|8|||e|3
Yucca filifera||s|10||7|8|||e|2
Yucca gigantea|Spineless yucca|u|6|3|||||e|3
Yucca glauca|Soapweed|s|1.5|0.5|7|8|||e|2
Yucca gloriosa|Spanish Dagger|s|1.8|1.2|7|9|||e|2
Yucca harrimaniae|Spanish Bayonet|s|0.4||||||e|2
Yucca recurvifolia|Curve-leaf yucca|s|2.5|1|9|10|||e|3
Yucca rupicola|Twisted-Leaf Yucca|s|0.6||9|9|||e|2
Yucca schidigera|Mojave Yucca|u|4.5||||||e|3
Yucca smalliana|Adam's Needle|s|1.2|1|||||e|2
Yucca treculiana|Torrey’s yucca or Spanish dagger|c|10|||||||3
Yucca whipplei|Our Lord's Candle|s|2|1|5|6|||e|3
Yushania anceps|Ringal|s|4.5||||||e|
Yushania maculata|Maculata bamboo|s|5|2.5|||||e|3
Yushania maling||s|3||||||e|
Zamia spp|Zamia cycads. Pine cone cycad|h|1|1||||||2
Zannichellia palustris|Horned Pondweed|h|0.5||5|7||||
Zantedeschia aethiopica|Arum Lily|h|1|0.6|7|11|||e|1
Zanthoxylum ailanthoides||c|18||||||d|2
Zanthoxylum alatum|Winged Prickly Ash|s|4||||||d|3
Zanthoxylum americanum|Prickly Ash - Northern|s|4|4|5|6|||d|2
Zanthoxylum beecheyanum||s|0.8||||||d|2
Zanthoxylum bungeanum||s|6||||||d|2
Zanthoxylum clava-herculis|Hercules Club. Prickly Ash - Southern|s|3||5|6|||d|2
Zanthoxylum coreanum||s|||||||d|1
Zanthoxylum nitidum||l|||||||e|
Zanthoxylum piperitum|Japanese Pepper Tree|s|2|2|4|6|||d|3
Zanthoxylum planispinum|Winged Prickly Ash|s|3.5||5|5|||d|3
Zanthoxylum schinifolium|Peppertree|s|4||7|8|||d|2
Zanthoxylum simulans|Szechuan Pepper|s|4|6|6|6|||d|3
Zea hybrids|Perennial corn|h|2|0.3||||||5
Zea mays|Sweet Corn|h|2||7|10|9|10||5
Zelkova schneideriana|Chinese Zelkova|c|30||4|4|||d|
Zelkova serrata|Japanese Zelkova|c|25|10|4|5|||d|1
Zephyranthes atamasca|Atamasco Lily|t|0.3|0.1|5|7||||1
Zieria smithii|Sandfly Bush|s|1.8||4|4|||e|
Zingiber officinale|Ginger: Common|h|1.5|1.5||||||4
Zizania aquatica|Wild Rice|h|3.5|0.2|7|9|9|10||5
Zizania latifolia|Manchurian Wild Rice|h|3.5||7|9|7|9||4
Zizia aptera|Meadow zizia|h|0.6|0.6|||||e|
Zizia aurea|Golden Alexanders|h|0.8||5|6||||2
Ziziphus jujuba|Jujube|c|10|7|4|5|10|10|d|4
Zostera marina|Eel Grass|h|1||6|9|8|10||2
Zoysia japonica|Korean Lawn Grass|h|0.2||6|8|6|8|e|1
Zygophyllum fabago|Syrian Bean Caper|h|1.2||7|9||||1
x Sorbaronia hybrid|Aronia x mountain ash|u|3|3|||||d|3
x Sorbopyrus hybrid|Pear x mountain ash|u|4|4|||||d|4
x Sorbo­crataegus hybrid|Haw x mountain ash|u|3|3|||||d|5
`;
