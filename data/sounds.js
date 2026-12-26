// Dữ liệu cho trò chơi nghe âm. Mỗi dòng là một cặp từ chỉ khác nhau một âm:
// [từ 1, phiên âm, nghĩa,  từ 2, phiên âm, nghĩa]. Từ 1 có âm a, từ 2 có âm b.
// lesson là số bài trong sách; lesson 0 là phần luyện thêm.
window.SOUNDS = [
{"lesson": 2, "a": "iː", "b": "ɪ", "pairs": [
  ["sheep", "/ʃiːp/", "con cừu", "ship", "/ʃɪp/", "tàu thủy"],
  ["seat", "/siːt/", "chỗ ngồi", "sit", "/sɪt/", "ngồi"],
  ["eat", "/iːt/", "ăn", "it", "/ɪt/", "nó"],
  ["cheap", "/tʃiːp/", "rẻ", "chip", "/tʃɪp/", "khoai tây chiên"],
  ["feet", "/fiːt/", "bàn chân (số nhiều)", "fit", "/fɪt/", "vừa vặn"],
  ["sleep", "/sliːp/", "ngủ", "slip", "/slɪp/", "trượt chân"],
  ["heat", "/hiːt/", "nhiệt, làm nóng", "hit", "/hɪt/", "đánh, đập"],
  ["wheel", "/wiːl/", "bánh xe", "will", "/wɪl/", "sẽ"]
]},
{"lesson": 2, "a": "uː", "b": "ʊ", "pairs": [
  ["pool", "/puːl/", "hồ bơi", "pull", "/pʊl/", "kéo"],
  ["fool", "/fuːl/", "kẻ ngốc", "full", "/fʊl/", "đầy, no"],
  ["Luke", "/luːk/", "Luke (tên người)", "look", "/lʊk/", "nhìn"],
  ["suit", "/suːt/", "bộ vest", "soot", "/sʊt/", "bồ hóng"]
]},
{"lesson": 3, "a": "ʌ", "b": "ɑː", "pairs": [
  ["cut", "/kʌt/", "cắt", "cart", "/kɑːt/", "xe đẩy"],
  ["hut", "/hʌt/", "túp lều", "heart", "/hɑːt/", "trái tim"],
  ["much", "/mʌtʃ/", "nhiều", "March", "/mɑːtʃ/", "tháng Ba"],
  ["duck", "/dʌk/", "con vịt", "dark", "/dɑːk/", "tối"],
  ["come", "/kʌm/", "đến", "calm", "/kɑːm/", "bình tĩnh"],
  ["bun", "/bʌn/", "bánh mì tròn", "barn", "/bɑːn/", "nhà kho ở nông trại"],
  ["hum", "/hʌm/", "ngân nga", "harm", "/hɑːm/", "gây hại"],
  ["cup", "/kʌp/", "cái tách", "carp", "/kɑːp/", "cá chép"]
]},
{"lesson": 3, "a": "ʌ", "b": "ɜː", "pairs": [
  ["shut", "/ʃʌt/", "đóng", "shirt", "/ʃɜːt/", "áo sơ mi"],
  ["hut", "/hʌt/", "túp lều", "hurt", "/hɜːt/", "đau, làm đau"],
  ["such", "/sʌtʃ/", "như thế", "search", "/sɜːtʃ/", "tìm kiếm"],
  ["bun", "/bʌn/", "bánh mì tròn", "burn", "/bɜːn/", "đốt, bỏng"],
  ["ton", "/tʌn/", "tấn", "turn", "/tɜːn/", "rẽ, xoay"],
  ["bud", "/bʌd/", "nụ hoa", "bird", "/bɜːd/", "con chim"],
  ["fun", "/fʌn/", "vui", "fern", "/fɜːn/", "cây dương xỉ"],
  ["gull", "/ɡʌl/", "chim mòng biển", "girl", "/ɡɜːl/", "cô gái"]
]},
{"lesson": 4, "a": "e", "b": "æ", "pairs": [
  ["pen", "/pen/", "bút mực", "pan", "/pæn/", "cái chảo"],
  ["men", "/men/", "đàn ông (số nhiều)", "man", "/mæn/", "đàn ông (số ít)"],
  ["bed", "/bed/", "cái giường", "bad", "/bæd/", "tệ, xấu"],
  ["said", "/sed/", "đã nói", "sad", "/sæd/", "buồn"],
  ["send", "/send/", "gửi", "sand", "/sænd/", "cát"],
  ["head", "/hed/", "cái đầu", "had", "/hæd/", "đã có"],
  ["dead", "/ded/", "đã chết", "dad", "/dæd/", "bố"],
  ["guess", "/ɡes/", "đoán", "gas", "/ɡæs/", "khí ga"]
]},
{"lesson": 4, "a": "ɒ", "b": "ɔː", "pairs": [
  ["shot", "/ʃɒt/", "cú sút, phát bắn", "short", "/ʃɔːt/", "ngắn, thấp"],
  ["spot", "/spɒt/", "đốm, nốt", "sport", "/spɔːt/", "thể thao"],
  ["pot", "/pɒt/", "cái nồi", "port", "/pɔːt/", "bến cảng"],
  ["fox", "/fɒks/", "con cáo", "forks", "/fɔːks/", "những cái nĩa"],
  ["cod", "/kɒd/", "cá tuyết", "cord", "/kɔːd/", "dây"],
  ["stock", "/stɒk/", "hàng trong kho", "stork", "/stɔːk/", "con cò"]
]},
{"lesson": 5, "a": "f", "b": "v", "pairs": [
  ["fan", "/fæn/", "cái quạt", "van", "/væn/", "xe tải nhỏ"],
  ["ferry", "/ˈferi/", "phà", "very", "/ˈveri/", "rất"],
  ["few", "/fjuː/", "ít", "view", "/vjuː/", "quang cảnh"],
  ["leaf", "/liːf/", "chiếc lá", "leave", "/liːv/", "rời đi"],
  ["safe", "/seɪf/", "an toàn", "save", "/seɪv/", "tiết kiệm, cứu"],
  ["proof", "/pruːf/", "bằng chứng", "prove", "/pruːv/", "chứng minh"],
  ["fine", "/faɪn/", "ổn, khỏe", "vine", "/vaɪn/", "cây leo"],
  ["fast", "/fɑːst/", "nhanh", "vast", "/vɑːst/", "rộng lớn"]
]},
{"lesson": 5, "a": "s", "b": "z", "pairs": [
  ["price", "/praɪs/", "giá", "prize", "/praɪz/", "giải thưởng"],
  ["ice", "/aɪs/", "nước đá", "eyes", "/aɪz/", "đôi mắt"],
  ["bus", "/bʌs/", "xe buýt", "buzz", "/bʌz/", "tiếng vo ve"],
  ["rice", "/raɪs/", "gạo, cơm", "rise", "/raɪz/", "mọc, tăng lên"],
  ["place", "/pleɪs/", "nơi chốn", "plays", "/pleɪz/", "chơi (he/she)"],
  ["peace", "/piːs/", "hòa bình", "peas", "/piːz/", "đậu Hà Lan"],
  ["Sue", "/suː/", "Sue (tên người)", "zoo", "/zuː/", "sở thú"],
  ["loose", "/luːs/", "rộng, lỏng", "lose", "/luːz/", "thua, làm mất"]
]},
{"lesson": 6, "a": "tʃ", "b": "dʒ", "pairs": [
  ["cheap", "/tʃiːp/", "rẻ", "jeep", "/dʒiːp/", "xe jeep"],
  ["choke", "/tʃəʊk/", "bị nghẹn", "joke", "/dʒəʊk/", "câu nói đùa"],
  ["chain", "/tʃeɪn/", "dây xích", "Jane", "/dʒeɪn/", "Jane (tên người)"],
  ["rich", "/rɪtʃ/", "giàu", "ridge", "/rɪdʒ/", "sườn núi"],
  ["chin", "/tʃɪn/", "cái cằm", "gin", "/dʒɪn/", "rượu gin"],
  ["cheer", "/tʃɪə(r)/", "reo hò, cổ vũ", "jeer", "/dʒɪə(r)/", "chế nhạo"],
  ["batch", "/bætʃ/", "một mẻ, một lô", "badge", "/bædʒ/", "huy hiệu"]
]},
{"lesson": 8, "a": "t", "b": "d", "pairs": [
  ["town", "/taʊn/", "thị trấn", "down", "/daʊn/", "xuống"],
  ["write", "/raɪt/", "viết", "ride", "/raɪd/", "cưỡi, đạp xe"],
  ["sent", "/sent/", "đã gửi", "send", "/send/", "gửi"],
  ["hat", "/hæt/", "cái mũ", "had", "/hæd/", "đã có"],
  ["cart", "/kɑːt/", "xe đẩy", "card", "/kɑːd/", "thẻ, thiệp"],
  ["seat", "/siːt/", "chỗ ngồi", "seed", "/siːd/", "hạt giống"],
  ["train", "/treɪn/", "tàu hỏa", "drain", "/dreɪn/", "cống thoát nước"],
  ["ten", "/ten/", "số mười", "den", "/den/", "hang thú"]
]},
{"lesson": 10, "a": "ɜː", "b": "əʊ", "pairs": [
  ["work", "/wɜːk/", "làm việc", "woke", "/wəʊk/", "đã thức dậy"],
  ["girl", "/ɡɜːl/", "cô gái", "goal", "/ɡəʊl/", "bàn thắng, mục tiêu"],
  ["burn", "/bɜːn/", "đốt, bỏng", "bone", "/bəʊn/", "xương"],
  ["turn", "/tɜːn/", "rẽ, xoay", "tone", "/təʊn/", "giọng điệu"],
  ["fern", "/fɜːn/", "cây dương xỉ", "phone", "/fəʊn/", "điện thoại"],
  ["curl", "/kɜːl/", "lọn tóc xoăn", "coal", "/kəʊl/", "than đá"],
  ["burst", "/bɜːst/", "nổ, vỡ", "boast", "/bəʊst/", "khoe khoang"],
  ["firm", "/fɜːm/", "chắc; công ty", "foam", "/fəʊm/", "bọt"]
]},
{"lesson": 10, "a": "iː", "b": "ɪə", "pairs": [
  ["bee", "/biː/", "con ong", "beer", "/bɪə(r)/", "bia"],
  ["he", "/hiː/", "anh ấy", "here", "/hɪə(r)/", "ở đây"],
  ["knee", "/niː/", "đầu gối", "near", "/nɪə(r)/", "gần"],
  ["pea", "/piː/", "hạt đậu", "pier", "/pɪə(r)/", "cầu tàu"],
  ["bead", "/biːd/", "hạt cườm", "beard", "/bɪəd/", "râu"],
  ["tea", "/tiː/", "trà", "tier", "/tɪə(r)/", "tầng, bậc"],
  ["fee", "/fiː/", "phí", "fear", "/fɪə(r)/", "nỗi sợ"]
]},
{"lesson": 11, "a": "ɪə", "b": "eə", "pairs": [
  ["ear", "/ɪə(r)/", "cái tai", "air", "/eə(r)/", "không khí"],
  ["here", "/hɪə(r)/", "ở đây", "hair", "/heə(r)/", "tóc"],
  ["beer", "/bɪə(r)/", "bia", "bear", "/beə(r)/", "con gấu"],
  ["cheer", "/tʃɪə(r)/", "reo hò, cổ vũ", "chair", "/tʃeə(r)/", "cái ghế"],
  ["fear", "/fɪə(r)/", "nỗi sợ", "fair", "/feə(r)/", "công bằng"],
  ["dear", "/dɪə(r)/", "thân mến", "dare", "/deə(r)/", "dám"],
  ["pier", "/pɪə(r)/", "cầu tàu", "pear", "/peə(r)/", "quả lê"],
  ["steer", "/stɪə(r)/", "lái", "stair", "/steə(r)/", "bậc thang"]
]},
{"lesson": 11, "a": "e", "b": "eɪ", "pairs": [
  ["pen", "/pen/", "bút mực", "pain", "/peɪn/", "cơn đau"],
  ["wet", "/wet/", "ướt", "wait", "/weɪt/", "chờ"],
  ["test", "/test/", "bài kiểm tra", "taste", "/teɪst/", "nếm, vị"],
  ["pepper", "/ˈpepə(r)/", "hạt tiêu", "paper", "/ˈpeɪpə(r)/", "giấy"],
  ["get", "/ɡet/", "lấy, nhận được", "gate", "/ɡeɪt/", "cổng"],
  ["let", "/let/", "để, cho phép", "late", "/leɪt/", "muộn"],
  ["sell", "/sel/", "bán", "sail", "/seɪl/", "chèo thuyền buồm"],
  ["letter", "/ˈletə(r)/", "lá thư", "later", "/ˈleɪtə(r)/", "lát nữa"]
]},
{"lesson": 12, "a": "ɔː", "b": "ɔɪ", "pairs": [
  ["all", "/ɔːl/", "tất cả", "oil", "/ɔɪl/", "dầu"],
  ["ball", "/bɔːl/", "quả bóng", "boil", "/bɔɪl/", "đun sôi, luộc"],
  ["corn", "/kɔːn/", "bắp, ngô", "coin", "/kɔɪn/", "đồng xu"],
  ["tore", "/tɔː(r)/", "đã xé", "toy", "/tɔɪ/", "đồ chơi"],
  ["jaw", "/dʒɔː/", "cái hàm", "joy", "/dʒɔɪ/", "niềm vui"],
  ["bore", "/bɔː(r)/", "làm chán", "boy", "/bɔɪ/", "cậu bé"],
  ["roar", "/rɔː(r)/", "gầm", "Roy", "/rɔɪ/", "Roy (tên người)"]
]},
{"lesson": 14, "a": "ɑː", "b": "aɪ", "pairs": [
  ["bar", "/bɑː(r)/", "quán bar, thanh", "buy", "/baɪ/", "mua"],
  ["heart", "/hɑːt/", "trái tim", "height", "/haɪt/", "chiều cao"],
  ["bark", "/bɑːk/", "sủa", "bike", "/baɪk/", "xe đạp"],
  ["hard", "/hɑːd/", "cứng, khó", "hide", "/haɪd/", "trốn, giấu"],
  ["guard", "/ɡɑːd/", "bảo vệ", "guide", "/ɡaɪd/", "hướng dẫn viên"],
  ["cart", "/kɑːt/", "xe đẩy", "kite", "/kaɪt/", "con diều"],
  ["lark", "/lɑːk/", "chim chiền chiện", "like", "/laɪk/", "thích"],
  ["mark", "/mɑːk/", "điểm, dấu", "Mike", "/maɪk/", "Mike (tên người)"]
]},
{"lesson": 14, "a": "ɑː", "b": "aʊ", "pairs": [
  ["car", "/kɑː(r)/", "ô tô", "cow", "/kaʊ/", "con bò"],
  ["art", "/ɑːt/", "nghệ thuật", "out", "/aʊt/", "ở ngoài"],
  ["arch", "/ɑːtʃ/", "mái vòm", "ouch", "/aʊtʃ/", "ối, đau quá!"],
  ["start", "/stɑːt/", "bắt đầu", "stout", "/staʊt/", "to béo, chắc nịch"],
  ["grass", "/ɡrɑːs/", "cỏ", "grouse", "/ɡraʊs/", "gà gô"],
  ["darn", "/dɑːn/", "mạng, vá (tất)", "down", "/daʊn/", "xuống"]
]},
{"lesson": 16, "a": "n", "b": "ŋ", "pairs": [
  ["thin", "/θɪn/", "mỏng, gầy", "thing", "/θɪŋ/", "đồ vật"],
  ["win", "/wɪn/", "thắng", "wing", "/wɪŋ/", "cái cánh"],
  ["ran", "/ræn/", "đã chạy", "rang", "/ræŋ/", "đã reo, đã gọi điện"],
  ["sun", "/sʌn/", "mặt trời", "sung", "/sʌŋ/", "hát (dạng V3)"],
  ["ton", "/tʌn/", "tấn", "tongue", "/tʌŋ/", "cái lưỡi"],
  ["sin", "/sɪn/", "tội lỗi", "sing", "/sɪŋ/", "hát"],
  ["ban", "/bæn/", "cấm", "bang", "/bæŋ/", "tiếng nổ"],
  ["fan", "/fæn/", "cái quạt", "fang", "/fæŋ/", "răng nanh"]
]},
{"lesson": 16, "a": "n", "b": "l", "pairs": [
  ["night", "/naɪt/", "ban đêm", "light", "/laɪt/", "ánh sáng, đèn"],
  ["no", "/nəʊ/", "không", "low", "/ləʊ/", "thấp"],
  ["nine", "/naɪn/", "số chín", "line", "/laɪn/", "đường kẻ, hàng"],
  ["knife", "/naɪf/", "con dao", "life", "/laɪf/", "cuộc sống"],
  ["net", "/net/", "cái lưới", "let", "/let/", "để, cho phép"],
  ["snow", "/snəʊ/", "tuyết", "slow", "/sləʊ/", "chậm"],
  ["name", "/neɪm/", "tên", "lame", "/leɪm/", "khập khiễng"],
  ["nap", "/næp/", "giấc ngủ ngắn", "lap", "/læp/", "lòng (khi ngồi); vòng đua"]
]},
{"lesson": 0, "a": "ʃ", "b": "tʃ", "pairs": [
  ["shop", "/ʃɒp/", "cửa hàng", "chop", "/tʃɒp/", "băm, thái"],
  ["share", "/ʃeə(r)/", "chia sẻ", "chair", "/tʃeə(r)/", "cái ghế"],
  ["wash", "/wɒʃ/", "rửa, giặt", "watch", "/wɒtʃ/", "xem; đồng hồ"],
  ["sheep", "/ʃiːp/", "con cừu", "cheap", "/tʃiːp/", "rẻ"],
  ["shoes", "/ʃuːz/", "đôi giày", "choose", "/tʃuːz/", "chọn"],
  ["cash", "/kæʃ/", "tiền mặt", "catch", "/kætʃ/", "bắt lấy"],
  ["ship", "/ʃɪp/", "tàu thủy", "chip", "/tʃɪp/", "khoai tây chiên"],
  ["shin", "/ʃɪn/", "cẳng chân", "chin", "/tʃɪn/", "cái cằm"]
]},
{"lesson": 0, "a": "θ", "b": "s", "pairs": [
  ["think", "/θɪŋk/", "nghĩ", "sink", "/sɪŋk/", "bồn rửa"],
  ["thick", "/θɪk/", "dày", "sick", "/sɪk/", "ốm"],
  ["thing", "/θɪŋ/", "đồ vật", "sing", "/sɪŋ/", "hát"],
  ["mouth", "/maʊθ/", "cái miệng", "mouse", "/maʊs/", "con chuột"],
  ["path", "/pɑːθ/", "lối đi", "pass", "/pɑːs/", "đi qua, đậu"],
  ["fourth", "/fɔːθ/", "thứ tư (số thứ tự)", "force", "/fɔːs/", "lực, ép buộc"],
  ["thumb", "/θʌm/", "ngón tay cái", "sum", "/sʌm/", "tổng"],
  ["worth", "/wɜːθ/", "đáng giá", "worse", "/wɜːs/", "tệ hơn"]
]},
{"lesson": 0, "a": "θ", "b": "t", "pairs": [
  ["three", "/θriː/", "số ba", "tree", "/triː/", "cái cây"],
  ["thin", "/θɪn/", "mỏng, gầy", "tin", "/tɪn/", "hộp thiếc"],
  ["thank", "/θæŋk/", "cảm ơn", "tank", "/tæŋk/", "bể chứa, xe tăng"],
  ["both", "/bəʊθ/", "cả hai", "boat", "/bəʊt/", "thuyền"],
  ["thought", "/θɔːt/", "đã nghĩ", "taught", "/tɔːt/", "đã dạy"],
  ["theme", "/θiːm/", "chủ đề", "team", "/tiːm/", "đội"],
  ["path", "/pɑːθ/", "lối đi", "part", "/pɑːt/", "phần"],
  ["fourth", "/fɔːθ/", "thứ tư (số thứ tự)", "fort", "/fɔːt/", "pháo đài"]
]},
{"lesson": 0, "a": "ð", "b": "d", "pairs": [
  ["they", "/ðeɪ/", "họ", "day", "/deɪ/", "ngày"],
  ["then", "/ðen/", "sau đó", "den", "/den/", "hang thú"],
  ["there", "/ðeə(r)/", "ở đó", "dare", "/deə(r)/", "dám"],
  ["those", "/ðəʊz/", "những cái kia", "doze", "/dəʊz/", "ngủ gật"],
  ["though", "/ðəʊ/", "mặc dù", "dough", "/dəʊ/", "bột nhào"],
  ["than", "/ðæn/", "hơn (so sánh)", "Dan", "/dæn/", "Dan (tên người)"],
  ["breathe", "/briːð/", "hít thở", "breed", "/briːd/", "giống (vật nuôi)"]
]},
{"lesson": 0, "a": "w", "b": "r", "pairs": [
  ["wait", "/weɪt/", "chờ", "rate", "/reɪt/", "tỉ lệ, đánh giá"],
  ["west", "/west/", "phía tây", "rest", "/rest/", "nghỉ ngơi"],
  ["white", "/waɪt/", "màu trắng", "right", "/raɪt/", "đúng, bên phải"],
  ["wide", "/waɪd/", "rộng", "ride", "/raɪd/", "cưỡi, đạp xe"],
  ["wing", "/wɪŋ/", "cái cánh", "ring", "/rɪŋ/", "chiếc nhẫn"],
  ["way", "/weɪ/", "con đường, cách", "ray", "/reɪ/", "tia (nắng)"],
  ["wise", "/waɪz/", "khôn ngoan", "rise", "/raɪz/", "mọc, tăng lên"],
  ["won", "/wʌn/", "đã thắng", "run", "/rʌn/", "chạy"]
]},
{"lesson": 0, "a": "t", "b": "s", "pairs": [
  ["night", "/naɪt/", "ban đêm", "nice", "/naɪs/", "tốt, đẹp"],
  ["right", "/raɪt/", "đúng, bên phải", "rice", "/raɪs/", "gạo, cơm"],
  ["plate", "/pleɪt/", "cái đĩa", "place", "/pleɪs/", "nơi chốn"],
  ["late", "/leɪt/", "muộn", "lace", "/leɪs/", "ren; dây giày"],
  ["met", "/met/", "đã gặp", "mess", "/mes/", "sự bừa bộn"],
  ["let", "/let/", "để, cho phép", "less", "/les/", "ít hơn"],
  ["kit", "/kɪt/", "bộ dụng cụ", "kiss", "/kɪs/", "hôn"],
  ["eight", "/eɪt/", "số tám", "ace", "/eɪs/", "quân át"]
]},
{"lesson": 0, "a": "t", "b": "k", "pairs": [
  ["bat", "/bæt/", "con dơi, gậy", "back", "/bæk/", "lưng, phía sau"],
  ["bite", "/baɪt/", "cắn", "bike", "/baɪk/", "xe đạp"],
  ["lot", "/lɒt/", "nhiều (a lot)", "lock", "/lɒk/", "khóa"],
  ["sit", "/sɪt/", "ngồi", "sick", "/sɪk/", "ốm"],
  ["net", "/net/", "cái lưới", "neck", "/nek/", "cái cổ"],
  ["late", "/leɪt/", "muộn", "lake", "/leɪk/", "hồ"],
  ["shot", "/ʃɒt/", "cú sút, phát bắn", "shock", "/ʃɒk/", "cú sốc"],
  ["part", "/pɑːt/", "phần", "park", "/pɑːk/", "công viên"]
]},
{"lesson": 0, "a": "k", "b": "ɡ", "pairs": [
  ["back", "/bæk/", "lưng, phía sau", "bag", "/bæɡ/", "túi"],
  ["pick", "/pɪk/", "chọn, hái", "pig", "/pɪɡ/", "con lợn"],
  ["lock", "/lɒk/", "khóa", "log", "/lɒɡ/", "khúc gỗ"],
  ["dock", "/dɒk/", "bến tàu", "dog", "/dɒɡ/", "con chó"],
  ["coat", "/kəʊt/", "áo khoác", "goat", "/ɡəʊt/", "con dê"],
  ["cold", "/kəʊld/", "lạnh", "gold", "/ɡəʊld/", "vàng"],
  ["came", "/keɪm/", "đã đến", "game", "/ɡeɪm/", "trò chơi"],
  ["class", "/klɑːs/", "lớp học", "glass", "/ɡlɑːs/", "thủy tinh, ly"]
]},
{"lesson": 0, "a": "p", "b": "b", "pairs": [
  ["cap", "/kæp/", "mũ lưỡi trai", "cab", "/kæb/", "xe taxi"],
  ["rope", "/rəʊp/", "dây thừng", "robe", "/rəʊb/", "áo choàng"],
  ["pea", "/piː/", "hạt đậu", "bee", "/biː/", "con ong"],
  ["pie", "/paɪ/", "bánh nướng", "buy", "/baɪ/", "mua"],
  ["pack", "/pæk/", "đóng gói", "back", "/bæk/", "lưng, phía sau"],
  ["pig", "/pɪɡ/", "con lợn", "big", "/bɪɡ/", "to, lớn"],
  ["pear", "/peə(r)/", "quả lê", "bear", "/beə(r)/", "con gấu"],
  ["park", "/pɑːk/", "công viên", "bark", "/bɑːk/", "sủa"]
]},
{"lesson": 0, "a": "s", "b": "ʃ", "pairs": [
  ["see", "/siː/", "nhìn thấy", "she", "/ʃiː/", "cô ấy"],
  ["sip", "/sɪp/", "nhấp một ngụm", "ship", "/ʃɪp/", "tàu thủy"],
  ["sort", "/sɔːt/", "loại", "short", "/ʃɔːt/", "ngắn, thấp"],
  ["same", "/seɪm/", "giống nhau", "shame", "/ʃeɪm/", "sự xấu hổ"],
  ["seat", "/siːt/", "chỗ ngồi", "sheet", "/ʃiːt/", "ga giường, tờ giấy"],
  ["sign", "/saɪn/", "biển hiệu", "shine", "/ʃaɪn/", "tỏa sáng"],
  ["sell", "/sel/", "bán", "shell", "/ʃel/", "vỏ sò"],
  ["mess", "/mes/", "sự bừa bộn", "mesh", "/meʃ/", "lưới"]
]}
];
