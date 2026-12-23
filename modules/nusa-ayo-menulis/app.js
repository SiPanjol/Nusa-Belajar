(() => {
  const LEVELS = [
  {
    "id": "pra",
    "title": "Pra-Menulis",
    "file": "data/pra.json",
    "fallback": [
      {
        "label": "Garis Lurus",
        "type": "line_h",
        "speak": "Tarik garis lurus dari kiri ke kanan"
      },
      {
        "label": "Garis Tegak",
        "type": "line_v",
        "speak": "Tarik garis tegak dari atas ke bawah"
      },
      {
        "label": "Garis Miring Kanan",
        "type": "diag_r",
        "speak": "Tarik garis miring dari kiri bawah ke kanan atas"
      },
      {
        "label": "Garis Miring Kiri",
        "type": "diag_l",
        "speak": "Tarik garis miring dari kiri atas ke kanan bawah"
      },
      {
        "label": "Zig-Zag",
        "type": "zigzag",
        "speak": "Ikuti garis zig-zag"
      },
      {
        "label": "Gelombang",
        "type": "wave",
        "speak": "Ikuti garis gelombang"
      },
      {
        "label": "Lingkaran",
        "type": "circle",
        "speak": "Tebalkan bentuk lingkaran"
      },
      {
        "label": "Kotak",
        "type": "square",
        "speak": "Tebalkan bentuk kotak"
      },
      {
        "label": "Segitiga",
        "type": "triangle",
        "speak": "Tebalkan bentuk segitiga"
      },
      {
        "label": "Huruf U",
        "type": "arch_u",
        "speak": "Ikuti garis lengkung seperti huruf U"
      }
    ]
  },
  {
    "id": "huruf_besar",
    "title": "Huruf Besar",
    "file": "data/huruf_besar.json",
    "fallback": [
      {
        "label": "A",
        "type": "text",
        "text": "A",
        "speak": "Ayo tulis huruf besar A"
      },
      {
        "label": "B",
        "type": "text",
        "text": "B",
        "speak": "Ayo tulis huruf besar B"
      },
      {
        "label": "C",
        "type": "text",
        "text": "C",
        "speak": "Ayo tulis huruf besar C"
      },
      {
        "label": "D",
        "type": "text",
        "text": "D",
        "speak": "Ayo tulis huruf besar D"
      },
      {
        "label": "E",
        "type": "text",
        "text": "E",
        "speak": "Ayo tulis huruf besar E"
      },
      {
        "label": "F",
        "type": "text",
        "text": "F",
        "speak": "Ayo tulis huruf besar F"
      },
      {
        "label": "G",
        "type": "text",
        "text": "G",
        "speak": "Ayo tulis huruf besar G"
      },
      {
        "label": "H",
        "type": "text",
        "text": "H",
        "speak": "Ayo tulis huruf besar H"
      },
      {
        "label": "I",
        "type": "text",
        "text": "I",
        "speak": "Ayo tulis huruf besar I"
      },
      {
        "label": "J",
        "type": "text",
        "text": "J",
        "speak": "Ayo tulis huruf besar J"
      },
      {
        "label": "K",
        "type": "text",
        "text": "K",
        "speak": "Ayo tulis huruf besar K"
      },
      {
        "label": "L",
        "type": "text",
        "text": "L",
        "speak": "Ayo tulis huruf besar L"
      },
      {
        "label": "M",
        "type": "text",
        "text": "M",
        "speak": "Ayo tulis huruf besar M"
      },
      {
        "label": "N",
        "type": "text",
        "text": "N",
        "speak": "Ayo tulis huruf besar N"
      },
      {
        "label": "O",
        "type": "text",
        "text": "O",
        "speak": "Ayo tulis huruf besar O"
      },
      {
        "label": "P",
        "type": "text",
        "text": "P",
        "speak": "Ayo tulis huruf besar P"
      },
      {
        "label": "Q",
        "type": "text",
        "text": "Q",
        "speak": "Ayo tulis huruf besar Q"
      },
      {
        "label": "R",
        "type": "text",
        "text": "R",
        "speak": "Ayo tulis huruf besar R"
      },
      {
        "label": "S",
        "type": "text",
        "text": "S",
        "speak": "Ayo tulis huruf besar S"
      },
      {
        "label": "T",
        "type": "text",
        "text": "T",
        "speak": "Ayo tulis huruf besar T"
      },
      {
        "label": "U",
        "type": "text",
        "text": "U",
        "speak": "Ayo tulis huruf besar U"
      },
      {
        "label": "V",
        "type": "text",
        "text": "V",
        "speak": "Ayo tulis huruf besar V"
      },
      {
        "label": "W",
        "type": "text",
        "text": "W",
        "speak": "Ayo tulis huruf besar W"
      },
      {
        "label": "X",
        "type": "text",
        "text": "X",
        "speak": "Ayo tulis huruf besar X"
      },
      {
        "label": "Y",
        "type": "text",
        "text": "Y",
        "speak": "Ayo tulis huruf besar Y"
      },
      {
        "label": "Z",
        "type": "text",
        "text": "Z",
        "speak": "Ayo tulis huruf besar Z"
      }
    ]
  },
  {
    "id": "huruf_kecil",
    "title": "Huruf Kecil",
    "file": "data/huruf_kecil.json",
    "fallback": [
      {
        "label": "a",
        "type": "text",
        "text": "a",
        "speak": "Ayo tulis huruf kecil a"
      },
      {
        "label": "b",
        "type": "text",
        "text": "b",
        "speak": "Ayo tulis huruf kecil b"
      },
      {
        "label": "c",
        "type": "text",
        "text": "c",
        "speak": "Ayo tulis huruf kecil c"
      },
      {
        "label": "d",
        "type": "text",
        "text": "d",
        "speak": "Ayo tulis huruf kecil d"
      },
      {
        "label": "e",
        "type": "text",
        "text": "e",
        "speak": "Ayo tulis huruf kecil e"
      },
      {
        "label": "f",
        "type": "text",
        "text": "f",
        "speak": "Ayo tulis huruf kecil f"
      },
      {
        "label": "g",
        "type": "text",
        "text": "g",
        "speak": "Ayo tulis huruf kecil g"
      },
      {
        "label": "h",
        "type": "text",
        "text": "h",
        "speak": "Ayo tulis huruf kecil h"
      },
      {
        "label": "i",
        "type": "text",
        "text": "i",
        "speak": "Ayo tulis huruf kecil i"
      },
      {
        "label": "j",
        "type": "text",
        "text": "j",
        "speak": "Ayo tulis huruf kecil j"
      },
      {
        "label": "k",
        "type": "text",
        "text": "k",
        "speak": "Ayo tulis huruf kecil k"
      },
      {
        "label": "l",
        "type": "text",
        "text": "l",
        "speak": "Ayo tulis huruf kecil l"
      },
      {
        "label": "m",
        "type": "text",
        "text": "m",
        "speak": "Ayo tulis huruf kecil m"
      },
      {
        "label": "n",
        "type": "text",
        "text": "n",
        "speak": "Ayo tulis huruf kecil n"
      },
      {
        "label": "o",
        "type": "text",
        "text": "o",
        "speak": "Ayo tulis huruf kecil o"
      },
      {
        "label": "p",
        "type": "text",
        "text": "p",
        "speak": "Ayo tulis huruf kecil p"
      },
      {
        "label": "q",
        "type": "text",
        "text": "q",
        "speak": "Ayo tulis huruf kecil q"
      },
      {
        "label": "r",
        "type": "text",
        "text": "r",
        "speak": "Ayo tulis huruf kecil r"
      },
      {
        "label": "s",
        "type": "text",
        "text": "s",
        "speak": "Ayo tulis huruf kecil s"
      },
      {
        "label": "t",
        "type": "text",
        "text": "t",
        "speak": "Ayo tulis huruf kecil t"
      },
      {
        "label": "u",
        "type": "text",
        "text": "u",
        "speak": "Ayo tulis huruf kecil u"
      },
      {
        "label": "v",
        "type": "text",
        "text": "v",
        "speak": "Ayo tulis huruf kecil v"
      },
      {
        "label": "w",
        "type": "text",
        "text": "w",
        "speak": "Ayo tulis huruf kecil w"
      },
      {
        "label": "x",
        "type": "text",
        "text": "x",
        "speak": "Ayo tulis huruf kecil x"
      },
      {
        "label": "y",
        "type": "text",
        "text": "y",
        "speak": "Ayo tulis huruf kecil y"
      },
      {
        "label": "z",
        "type": "text",
        "text": "z",
        "speak": "Ayo tulis huruf kecil z"
      }
    ]
  },
  {
    "id": "angka",
    "title": "Angka 0–9",
    "file": "data/angka.json",
    "fallback": [
      {
        "label": "0",
        "type": "text",
        "text": "0",
        "speak": "Ayo tulis angka 0"
      },
      {
        "label": "1",
        "type": "text",
        "text": "1",
        "speak": "Ayo tulis angka 1"
      },
      {
        "label": "2",
        "type": "text",
        "text": "2",
        "speak": "Ayo tulis angka 2"
      },
      {
        "label": "3",
        "type": "text",
        "text": "3",
        "speak": "Ayo tulis angka 3"
      },
      {
        "label": "4",
        "type": "text",
        "text": "4",
        "speak": "Ayo tulis angka 4"
      },
      {
        "label": "5",
        "type": "text",
        "text": "5",
        "speak": "Ayo tulis angka 5"
      },
      {
        "label": "6",
        "type": "text",
        "text": "6",
        "speak": "Ayo tulis angka 6"
      },
      {
        "label": "7",
        "type": "text",
        "text": "7",
        "speak": "Ayo tulis angka 7"
      },
      {
        "label": "8",
        "type": "text",
        "text": "8",
        "speak": "Ayo tulis angka 8"
      },
      {
        "label": "9",
        "type": "text",
        "text": "9",
        "speak": "Ayo tulis angka 9"
      }
    ]
  },
  {
    "id": "sukukata",
    "title": "Suku Kata",
    "file": "data/sukukata.json",
    "fallback": [
      {
        "label": "ba",
        "type": "text",
        "text": "ba",
        "speak": "Ayo tulis suku kata ba"
      },
      {
        "label": "bi",
        "type": "text",
        "text": "bi",
        "speak": "Ayo tulis suku kata bi"
      },
      {
        "label": "bu",
        "type": "text",
        "text": "bu",
        "speak": "Ayo tulis suku kata bu"
      },
      {
        "label": "be",
        "type": "text",
        "text": "be",
        "speak": "Ayo tulis suku kata be"
      },
      {
        "label": "bo",
        "type": "text",
        "text": "bo",
        "speak": "Ayo tulis suku kata bo"
      },
      {
        "label": "ca",
        "type": "text",
        "text": "ca",
        "speak": "Ayo tulis suku kata ca"
      },
      {
        "label": "ci",
        "type": "text",
        "text": "ci",
        "speak": "Ayo tulis suku kata ci"
      },
      {
        "label": "cu",
        "type": "text",
        "text": "cu",
        "speak": "Ayo tulis suku kata cu"
      },
      {
        "label": "ce",
        "type": "text",
        "text": "ce",
        "speak": "Ayo tulis suku kata ce"
      },
      {
        "label": "co",
        "type": "text",
        "text": "co",
        "speak": "Ayo tulis suku kata co"
      },
      {
        "label": "da",
        "type": "text",
        "text": "da",
        "speak": "Ayo tulis suku kata da"
      },
      {
        "label": "di",
        "type": "text",
        "text": "di",
        "speak": "Ayo tulis suku kata di"
      },
      {
        "label": "du",
        "type": "text",
        "text": "du",
        "speak": "Ayo tulis suku kata du"
      },
      {
        "label": "de",
        "type": "text",
        "text": "de",
        "speak": "Ayo tulis suku kata de"
      },
      {
        "label": "do",
        "type": "text",
        "text": "do",
        "speak": "Ayo tulis suku kata do"
      },
      {
        "label": "ga",
        "type": "text",
        "text": "ga",
        "speak": "Ayo tulis suku kata ga"
      },
      {
        "label": "gi",
        "type": "text",
        "text": "gi",
        "speak": "Ayo tulis suku kata gi"
      },
      {
        "label": "gu",
        "type": "text",
        "text": "gu",
        "speak": "Ayo tulis suku kata gu"
      },
      {
        "label": "ge",
        "type": "text",
        "text": "ge",
        "speak": "Ayo tulis suku kata ge"
      },
      {
        "label": "go",
        "type": "text",
        "text": "go",
        "speak": "Ayo tulis suku kata go"
      },
      {
        "label": "ha",
        "type": "text",
        "text": "ha",
        "speak": "Ayo tulis suku kata ha"
      },
      {
        "label": "hi",
        "type": "text",
        "text": "hi",
        "speak": "Ayo tulis suku kata hi"
      },
      {
        "label": "hu",
        "type": "text",
        "text": "hu",
        "speak": "Ayo tulis suku kata hu"
      },
      {
        "label": "he",
        "type": "text",
        "text": "he",
        "speak": "Ayo tulis suku kata he"
      },
      {
        "label": "ho",
        "type": "text",
        "text": "ho",
        "speak": "Ayo tulis suku kata ho"
      },
      {
        "label": "ja",
        "type": "text",
        "text": "ja",
        "speak": "Ayo tulis suku kata ja"
      },
      {
        "label": "ji",
        "type": "text",
        "text": "ji",
        "speak": "Ayo tulis suku kata ji"
      },
      {
        "label": "ju",
        "type": "text",
        "text": "ju",
        "speak": "Ayo tulis suku kata ju"
      },
      {
        "label": "je",
        "type": "text",
        "text": "je",
        "speak": "Ayo tulis suku kata je"
      },
      {
        "label": "jo",
        "type": "text",
        "text": "jo",
        "speak": "Ayo tulis suku kata jo"
      },
      {
        "label": "ka",
        "type": "text",
        "text": "ka",
        "speak": "Ayo tulis suku kata ka"
      },
      {
        "label": "ki",
        "type": "text",
        "text": "ki",
        "speak": "Ayo tulis suku kata ki"
      },
      {
        "label": "ku",
        "type": "text",
        "text": "ku",
        "speak": "Ayo tulis suku kata ku"
      },
      {
        "label": "ke",
        "type": "text",
        "text": "ke",
        "speak": "Ayo tulis suku kata ke"
      },
      {
        "label": "ko",
        "type": "text",
        "text": "ko",
        "speak": "Ayo tulis suku kata ko"
      },
      {
        "label": "la",
        "type": "text",
        "text": "la",
        "speak": "Ayo tulis suku kata la"
      },
      {
        "label": "li",
        "type": "text",
        "text": "li",
        "speak": "Ayo tulis suku kata li"
      },
      {
        "label": "lu",
        "type": "text",
        "text": "lu",
        "speak": "Ayo tulis suku kata lu"
      },
      {
        "label": "le",
        "type": "text",
        "text": "le",
        "speak": "Ayo tulis suku kata le"
      },
      {
        "label": "lo",
        "type": "text",
        "text": "lo",
        "speak": "Ayo tulis suku kata lo"
      },
      {
        "label": "ma",
        "type": "text",
        "text": "ma",
        "speak": "Ayo tulis suku kata ma"
      },
      {
        "label": "mi",
        "type": "text",
        "text": "mi",
        "speak": "Ayo tulis suku kata mi"
      },
      {
        "label": "mu",
        "type": "text",
        "text": "mu",
        "speak": "Ayo tulis suku kata mu"
      },
      {
        "label": "me",
        "type": "text",
        "text": "me",
        "speak": "Ayo tulis suku kata me"
      },
      {
        "label": "mo",
        "type": "text",
        "text": "mo",
        "speak": "Ayo tulis suku kata mo"
      },
      {
        "label": "na",
        "type": "text",
        "text": "na",
        "speak": "Ayo tulis suku kata na"
      },
      {
        "label": "ni",
        "type": "text",
        "text": "ni",
        "speak": "Ayo tulis suku kata ni"
      },
      {
        "label": "nu",
        "type": "text",
        "text": "nu",
        "speak": "Ayo tulis suku kata nu"
      },
      {
        "label": "ne",
        "type": "text",
        "text": "ne",
        "speak": "Ayo tulis suku kata ne"
      },
      {
        "label": "no",
        "type": "text",
        "text": "no",
        "speak": "Ayo tulis suku kata no"
      },
      {
        "label": "pa",
        "type": "text",
        "text": "pa",
        "speak": "Ayo tulis suku kata pa"
      },
      {
        "label": "pi",
        "type": "text",
        "text": "pi",
        "speak": "Ayo tulis suku kata pi"
      },
      {
        "label": "pu",
        "type": "text",
        "text": "pu",
        "speak": "Ayo tulis suku kata pu"
      },
      {
        "label": "pe",
        "type": "text",
        "text": "pe",
        "speak": "Ayo tulis suku kata pe"
      },
      {
        "label": "po",
        "type": "text",
        "text": "po",
        "speak": "Ayo tulis suku kata po"
      },
      {
        "label": "ra",
        "type": "text",
        "text": "ra",
        "speak": "Ayo tulis suku kata ra"
      },
      {
        "label": "ri",
        "type": "text",
        "text": "ri",
        "speak": "Ayo tulis suku kata ri"
      },
      {
        "label": "ru",
        "type": "text",
        "text": "ru",
        "speak": "Ayo tulis suku kata ru"
      },
      {
        "label": "re",
        "type": "text",
        "text": "re",
        "speak": "Ayo tulis suku kata re"
      },
      {
        "label": "ro",
        "type": "text",
        "text": "ro",
        "speak": "Ayo tulis suku kata ro"
      },
      {
        "label": "sa",
        "type": "text",
        "text": "sa",
        "speak": "Ayo tulis suku kata sa"
      },
      {
        "label": "si",
        "type": "text",
        "text": "si",
        "speak": "Ayo tulis suku kata si"
      },
      {
        "label": "su",
        "type": "text",
        "text": "su",
        "speak": "Ayo tulis suku kata su"
      },
      {
        "label": "se",
        "type": "text",
        "text": "se",
        "speak": "Ayo tulis suku kata se"
      },
      {
        "label": "so",
        "type": "text",
        "text": "so",
        "speak": "Ayo tulis suku kata so"
      },
      {
        "label": "ta",
        "type": "text",
        "text": "ta",
        "speak": "Ayo tulis suku kata ta"
      },
      {
        "label": "ti",
        "type": "text",
        "text": "ti",
        "speak": "Ayo tulis suku kata ti"
      },
      {
        "label": "tu",
        "type": "text",
        "text": "tu",
        "speak": "Ayo tulis suku kata tu"
      },
      {
        "label": "te",
        "type": "text",
        "text": "te",
        "speak": "Ayo tulis suku kata te"
      },
      {
        "label": "to",
        "type": "text",
        "text": "to",
        "speak": "Ayo tulis suku kata to"
      }
    ]
  },
  {
    "id": "kata",
    "title": "Kata Pendek",
    "file": "data/kata.json",
    "fallback": [
      {
        "label": "ibu",
        "type": "text",
        "text": "ibu",
        "speak": "Ayo tulis kata ibu"
      },
      {
        "label": "api",
        "type": "text",
        "text": "api",
        "speak": "Ayo tulis kata api"
      },
      {
        "label": "ubi",
        "type": "text",
        "text": "ubi",
        "speak": "Ayo tulis kata ubi"
      },
      {
        "label": "aku",
        "type": "text",
        "text": "aku",
        "speak": "Ayo tulis kata aku"
      },
      {
        "label": "ini",
        "type": "text",
        "text": "ini",
        "speak": "Ayo tulis kata ini"
      },
      {
        "label": "itu",
        "type": "text",
        "text": "itu",
        "speak": "Ayo tulis kata itu"
      },
      {
        "label": "buku",
        "type": "text",
        "text": "buku",
        "speak": "Ayo tulis kata buku"
      },
      {
        "label": "bola",
        "type": "text",
        "text": "bola",
        "speak": "Ayo tulis kata bola"
      },
      {
        "label": "baju",
        "type": "text",
        "text": "baju",
        "speak": "Ayo tulis kata baju"
      },
      {
        "label": "mata",
        "type": "text",
        "text": "mata",
        "speak": "Ayo tulis kata mata"
      },
      {
        "label": "kaki",
        "type": "text",
        "text": "kaki",
        "speak": "Ayo tulis kata kaki"
      },
      {
        "label": "susu",
        "type": "text",
        "text": "susu",
        "speak": "Ayo tulis kata susu"
      },
      {
        "label": "apel",
        "type": "text",
        "text": "apel",
        "speak": "Ayo tulis kata apel"
      },
      {
        "label": "kuda",
        "type": "text",
        "text": "kuda",
        "speak": "Ayo tulis kata kuda"
      },
      {
        "label": "sapi",
        "type": "text",
        "text": "sapi",
        "speak": "Ayo tulis kata sapi"
      },
      {
        "label": "rusa",
        "type": "text",
        "text": "rusa",
        "speak": "Ayo tulis kata rusa"
      },
      {
        "label": "roda",
        "type": "text",
        "text": "roda",
        "speak": "Ayo tulis kata roda"
      },
      {
        "label": "meja",
        "type": "text",
        "text": "meja",
        "speak": "Ayo tulis kata meja"
      },
      {
        "label": "topi",
        "type": "text",
        "text": "topi",
        "speak": "Ayo tulis kata topi"
      },
      {
        "label": "roti",
        "type": "text",
        "text": "roti",
        "speak": "Ayo tulis kata roti"
      },
      {
        "label": "gula",
        "type": "text",
        "text": "gula",
        "speak": "Ayo tulis kata gula"
      },
      {
        "label": "padi",
        "type": "text",
        "text": "padi",
        "speak": "Ayo tulis kata padi"
      },
      {
        "label": "kaca",
        "type": "text",
        "text": "kaca",
        "speak": "Ayo tulis kata kaca"
      },
      {
        "label": "lampu",
        "type": "text",
        "text": "lampu",
        "speak": "Ayo tulis kata lampu"
      },
      {
        "label": "sapu",
        "type": "text",
        "text": "sapu",
        "speak": "Ayo tulis kata sapu"
      },
      {
        "label": "pita",
        "type": "text",
        "text": "pita",
        "speak": "Ayo tulis kata pita"
      },
      {
        "label": "dadu",
        "type": "text",
        "text": "dadu",
        "speak": "Ayo tulis kata dadu"
      },
      {
        "label": "jari",
        "type": "text",
        "text": "jari",
        "speak": "Ayo tulis kata jari"
      },
      {
        "label": "tali",
        "type": "text",
        "text": "tali",
        "speak": "Ayo tulis kata tali"
      },
      {
        "label": "nusa",
        "type": "text",
        "text": "nusa",
        "speak": "Ayo tulis kata nusa"
      }
    ]
  },
  {
    "id": "kalimat",
    "title": "Kalimat Pendek",
    "file": "data/kalimat.json",
    "fallback": [
      {
        "label": "ini ibu",
        "type": "text",
        "text": "ini ibu",
        "speak": "Ayo tulis kalimat: ini ibu"
      },
      {
        "label": "ini ayah",
        "type": "text",
        "text": "ini ayah",
        "speak": "Ayo tulis kalimat: ini ayah"
      },
      {
        "label": "itu bola",
        "type": "text",
        "text": "itu bola",
        "speak": "Ayo tulis kalimat: itu bola"
      },
      {
        "label": "ini buku",
        "type": "text",
        "text": "ini buku",
        "speak": "Ayo tulis kalimat: ini buku"
      },
      {
        "label": "ada rusa",
        "type": "text",
        "text": "ada rusa",
        "speak": "Ayo tulis kalimat: ada rusa"
      },
      {
        "label": "baju baru",
        "type": "text",
        "text": "baju baru",
        "speak": "Ayo tulis kalimat: baju baru"
      },
      {
        "label": "susu sapi",
        "type": "text",
        "text": "susu sapi",
        "speak": "Ayo tulis kalimat: susu sapi"
      },
      {
        "label": "kucing tidur",
        "type": "text",
        "text": "kucing tidur",
        "speak": "Ayo tulis kalimat: kucing tidur"
      },
      {
        "label": "ikan renang",
        "type": "text",
        "text": "ikan renang",
        "speak": "Ayo tulis kalimat: ikan renang"
      },
      {
        "label": "burung terbang",
        "type": "text",
        "text": "burung terbang",
        "speak": "Ayo tulis kalimat: burung terbang"
      },
      {
        "label": "saya suka buku",
        "type": "text",
        "text": "saya suka buku",
        "speak": "Ayo tulis kalimat: saya suka buku"
      },
      {
        "label": "budi baca buku",
        "type": "text",
        "text": "budi baca buku",
        "speak": "Ayo tulis kalimat: budi baca buku"
      },
      {
        "label": "ani makan apel",
        "type": "text",
        "text": "ani makan apel",
        "speak": "Ayo tulis kalimat: ani makan apel"
      },
      {
        "label": "ibu beli roti",
        "type": "text",
        "text": "ibu beli roti",
        "speak": "Ayo tulis kalimat: ibu beli roti"
      },
      {
        "label": "ayah cuci mobil",
        "type": "text",
        "text": "ayah cuci mobil",
        "speak": "Ayo tulis kalimat: ayah cuci mobil"
      },
      {
        "label": "siti minum susu",
        "type": "text",
        "text": "siti minum susu",
        "speak": "Ayo tulis kalimat: siti minum susu"
      },
      {
        "label": "doni main bola",
        "type": "text",
        "text": "doni main bola",
        "speak": "Ayo tulis kalimat: doni main bola"
      },
      {
        "label": "rina siram bunga",
        "type": "text",
        "text": "rina siram bunga",
        "speak": "Ayo tulis kalimat: rina siram bunga"
      },
      {
        "label": "adik cuci tangan",
        "type": "text",
        "text": "adik cuci tangan",
        "speak": "Ayo tulis kalimat: adik cuci tangan"
      },
      {
        "label": "kakak sapu lantai",
        "type": "text",
        "text": "kakak sapu lantai",
        "speak": "Ayo tulis kalimat: kakak sapu lantai"
      },
      {
        "label": "aku anak hebat",
        "type": "text",
        "text": "aku anak hebat",
        "speak": "Ayo tulis kalimat: aku anak hebat"
      },
      {
        "label": "aku rajin belajar",
        "type": "text",
        "text": "aku rajin belajar",
        "speak": "Ayo tulis kalimat: aku rajin belajar"
      },
      {
        "label": "saya sayang ibu",
        "type": "text",
        "text": "saya sayang ibu",
        "speak": "Ayo tulis kalimat: saya sayang ibu"
      },
      {
        "label": "kita jaga bersih",
        "type": "text",
        "text": "kita jaga bersih",
        "speak": "Ayo tulis kalimat: kita jaga bersih"
      },
      {
        "label": "pagi hari cerah",
        "type": "text",
        "text": "pagi hari cerah",
        "speak": "Ayo tulis kalimat: pagi hari cerah"
      }
    ]
  },
  {
    "id": "ng_ny_mati",
    "title": "NG/NY & Huruf Mati",
    "file": "data/ng_ny_mati.json",
    "fallback": [
      {
        "label": "bunga",
        "type": "text",
        "text": "bunga",
        "speak": "Ayo tulis kata bunga"
      },
      {
        "label": "kucing",
        "type": "text",
        "text": "kucing",
        "speak": "Ayo tulis kata kucing"
      },
      {
        "label": "pelangi",
        "type": "text",
        "text": "pelangi",
        "speak": "Ayo tulis kata pelangi"
      },
      {
        "label": "tangan",
        "type": "text",
        "text": "tangan",
        "speak": "Ayo tulis kata tangan"
      },
      {
        "label": "pisang",
        "type": "text",
        "text": "pisang",
        "speak": "Ayo tulis kata pisang"
      },
      {
        "label": "jagung",
        "type": "text",
        "text": "jagung",
        "speak": "Ayo tulis kata jagung"
      },
      {
        "label": "payung",
        "type": "text",
        "text": "payung",
        "speak": "Ayo tulis kata payung"
      },
      {
        "label": "gunung",
        "type": "text",
        "text": "gunung",
        "speak": "Ayo tulis kata gunung"
      },
      {
        "label": "nyanyi",
        "type": "text",
        "text": "nyanyi",
        "speak": "Ayo tulis kata nyanyi"
      },
      {
        "label": "nyamuk",
        "type": "text",
        "text": "nyamuk",
        "speak": "Ayo tulis kata nyamuk"
      },
      {
        "label": "nyonya",
        "type": "text",
        "text": "nyonya",
        "speak": "Ayo tulis kata nyonya"
      },
      {
        "label": "penyu",
        "type": "text",
        "text": "penyu",
        "speak": "Ayo tulis kata penyu"
      },
      {
        "label": "pantai",
        "type": "text",
        "text": "pantai",
        "speak": "Ayo tulis kata pantai"
      },
      {
        "label": "terbang",
        "type": "text",
        "text": "terbang",
        "speak": "Ayo tulis kata terbang"
      },
      {
        "label": "makan",
        "type": "text",
        "text": "makan",
        "speak": "Ayo tulis kata makan"
      },
      {
        "label": "minum",
        "type": "text",
        "text": "minum",
        "speak": "Ayo tulis kata minum"
      },
      {
        "label": "tidur",
        "type": "text",
        "text": "tidur",
        "speak": "Ayo tulis kata tidur"
      },
      {
        "label": "bantal",
        "type": "text",
        "text": "bantal",
        "speak": "Ayo tulis kata bantal"
      },
      {
        "label": "sandal",
        "type": "text",
        "text": "sandal",
        "speak": "Ayo tulis kata sandal"
      },
      {
        "label": "kambing",
        "type": "text",
        "text": "kambing",
        "speak": "Ayo tulis kata kambing"
      }
    ]
  },
  {
    "id": "tanda_baca",
    "title": "Tanda Baca & Kapital",
    "file": "data/tanda_baca.json",
    "fallback": [
      {
        "label": "Ini buku Budi.",
        "type": "text",
        "text": "Ini buku Budi.",
        "speak": "Ayo tulis kalimat dengan tanda baca: Ini buku Budi."
      },
      {
        "label": "Ibu beli roti.",
        "type": "text",
        "text": "Ibu beli roti.",
        "speak": "Ayo tulis kalimat dengan tanda baca: Ibu beli roti."
      },
      {
        "label": "Ayo cuci tangan!",
        "type": "text",
        "text": "Ayo cuci tangan!",
        "speak": "Ayo tulis kalimat dengan tanda baca: Ayo cuci tangan!"
      },
      {
        "label": "Apa nama kamu?",
        "type": "text",
        "text": "Apa nama kamu?",
        "speak": "Ayo tulis kalimat dengan tanda baca: Apa nama kamu?"
      },
      {
        "label": "Di mana bola Doni?",
        "type": "text",
        "text": "Di mana bola Doni?",
        "speak": "Ayo tulis kalimat dengan tanda baca: Di mana bola Doni?"
      },
      {
        "label": "Siti rajin belajar.",
        "type": "text",
        "text": "Siti rajin belajar.",
        "speak": "Ayo tulis kalimat dengan tanda baca: Siti rajin belajar."
      },
      {
        "label": "Aku sayang ayah.",
        "type": "text",
        "text": "Aku sayang ayah.",
        "speak": "Ayo tulis kalimat dengan tanda baca: Aku sayang ayah."
      },
      {
        "label": "Hore, aku menang!",
        "type": "text",
        "text": "Hore, aku menang!",
        "speak": "Ayo tulis kalimat dengan tanda baca: Hore, aku menang!"
      },
      {
        "label": "Siapa di rumah?",
        "type": "text",
        "text": "Siapa di rumah?",
        "speak": "Ayo tulis kalimat dengan tanda baca: Siapa di rumah?"
      },
      {
        "label": "Kucing tidur nyenyak.",
        "type": "text",
        "text": "Kucing tidur nyenyak.",
        "speak": "Ayo tulis kalimat dengan tanda baca: Kucing tidur nyenyak."
      },
      {
        "label": "Pagi hari cerah.",
        "type": "text",
        "text": "Pagi hari cerah.",
        "speak": "Ayo tulis kalimat dengan tanda baca: Pagi hari cerah."
      },
      {
        "label": "Tolong ambil buku!",
        "type": "text",
        "text": "Tolong ambil buku!",
        "speak": "Ayo tulis kalimat dengan tanda baca: Tolong ambil buku!"
      },
      {
        "label": "Berapa umur kamu?",
        "type": "text",
        "text": "Berapa umur kamu?",
        "speak": "Ayo tulis kalimat dengan tanda baca: Berapa umur kamu?"
      },
      {
        "label": "Kita jaga bersih.",
        "type": "text",
        "text": "Kita jaga bersih.",
        "speak": "Ayo tulis kalimat dengan tanda baca: Kita jaga bersih."
      },
      {
        "label": "Bunga itu indah.",
        "type": "text",
        "text": "Bunga itu indah.",
        "speak": "Ayo tulis kalimat dengan tanda baca: Bunga itu indah."
      }
    ]
  },
  {
    "id": "angka_10_20",
    "title": "Angka 10–20",
    "file": "data/angka_10_20.json",
    "fallback": [
      {
        "label": "10",
        "type": "text",
        "text": "10",
        "speak": "Ayo tulis angka 10"
      },
      {
        "label": "11",
        "type": "text",
        "text": "11",
        "speak": "Ayo tulis angka 11"
      },
      {
        "label": "12",
        "type": "text",
        "text": "12",
        "speak": "Ayo tulis angka 12"
      },
      {
        "label": "13",
        "type": "text",
        "text": "13",
        "speak": "Ayo tulis angka 13"
      },
      {
        "label": "14",
        "type": "text",
        "text": "14",
        "speak": "Ayo tulis angka 14"
      },
      {
        "label": "15",
        "type": "text",
        "text": "15",
        "speak": "Ayo tulis angka 15"
      },
      {
        "label": "16",
        "type": "text",
        "text": "16",
        "speak": "Ayo tulis angka 16"
      },
      {
        "label": "17",
        "type": "text",
        "text": "17",
        "speak": "Ayo tulis angka 17"
      },
      {
        "label": "18",
        "type": "text",
        "text": "18",
        "speak": "Ayo tulis angka 18"
      },
      {
        "label": "19",
        "type": "text",
        "text": "19",
        "speak": "Ayo tulis angka 19"
      },
      {
        "label": "20",
        "type": "text",
        "text": "20",
        "speak": "Ayo tulis angka 20"
      }
    ]
  },
  {
    "id": "dikte",
    "title": "Mode Dikte Bebas",
    "file": "data/dikte.json",
    "fallback": [
      {
        "label": "Dikte #1",
        "type": "text",
        "text": "a",
        "hideGuide": true,
        "speak": "Dengar dan tulis sendiri: a"
      },
      {
        "label": "Dikte #2",
        "type": "text",
        "text": "i",
        "hideGuide": true,
        "speak": "Dengar dan tulis sendiri: i"
      },
      {
        "label": "Dikte #3",
        "type": "text",
        "text": "u",
        "hideGuide": true,
        "speak": "Dengar dan tulis sendiri: u"
      },
      {
        "label": "Dikte #4",
        "type": "text",
        "text": "e",
        "hideGuide": true,
        "speak": "Dengar dan tulis sendiri: e"
      },
      {
        "label": "Dikte #5",
        "type": "text",
        "text": "o",
        "hideGuide": true,
        "speak": "Dengar dan tulis sendiri: o"
      },
      {
        "label": "Dikte #6",
        "type": "text",
        "text": "ba",
        "hideGuide": true,
        "speak": "Dengar dan tulis sendiri: ba"
      },
      {
        "label": "Dikte #7",
        "type": "text",
        "text": "bi",
        "hideGuide": true,
        "speak": "Dengar dan tulis sendiri: bi"
      },
      {
        "label": "Dikte #8",
        "type": "text",
        "text": "bu",
        "hideGuide": true,
        "speak": "Dengar dan tulis sendiri: bu"
      },
      {
        "label": "Dikte #9",
        "type": "text",
        "text": "mama",
        "hideGuide": true,
        "speak": "Dengar dan tulis sendiri: mama"
      },
      {
        "label": "Dikte #10",
        "type": "text",
        "text": "papa",
        "hideGuide": true,
        "speak": "Dengar dan tulis sendiri: papa"
      },
      {
        "label": "Dikte #11",
        "type": "text",
        "text": "ibu",
        "hideGuide": true,
        "speak": "Dengar dan tulis sendiri: ibu"
      },
      {
        "label": "Dikte #12",
        "type": "text",
        "text": "bola",
        "hideGuide": true,
        "speak": "Dengar dan tulis sendiri: bola"
      },
      {
        "label": "Dikte #13",
        "type": "text",
        "text": "buku",
        "hideGuide": true,
        "speak": "Dengar dan tulis sendiri: buku"
      },
      {
        "label": "Dikte #14",
        "type": "text",
        "text": "susu",
        "hideGuide": true,
        "speak": "Dengar dan tulis sendiri: susu"
      },
      {
        "label": "Dikte #15",
        "type": "text",
        "text": "apel",
        "hideGuide": true,
        "speak": "Dengar dan tulis sendiri: apel"
      }
    ]
  }
];

  const TROPHIES = [
    { name: "Pemula Hebat", desc: "Selesaikan 2 latihan menulis", emoji: "🥉", req: 2 },
    { name: "Tangan Terampil", desc: "Kumpulkan 5 bintang menulis", emoji: "🥈", req: 5 },
    { name: "Penulis Cilik", desc: "Kumpulkan 10 bintang menulis", emoji: "🥇", req: 10 },
    { name: "Juara Huruf", desc: "Kumpulkan 20 bintang menulis", emoji: "🏅", req: 20 },
    { name: "Bintang NUSA", desc: "Kumpulkan 35 bintang menulis", emoji: "👑", req: 35 }
  ];

  const STORAGE_KEY = "nusa_ayo_menulis_v7";
  const MIN_COVERAGE = 0.38;

  let state = loadState();
  let viewName = "home";
  let currentLevel = null;
  let currentItems = [];
  let currentIndex = 0;
  let brushColor = "#22c55e";
  let isDrawing = false;
  let lastPt = null;
  let musicOn = false;
  let sfxOn = true;

  const maskCanvas = document.createElement("canvas");
  const maskCtx = maskCanvas.getContext("2d");

  const homeView = document.getElementById("homeView");
  const menuView = document.getElementById("menuView");
  const levelView = document.getElementById("levelView");
  const btnBack = document.getElementById("btnBack");
  const brandHome = document.getElementById("brandHome");
  const headerTitle = document.getElementById("headerTitle");
  const btnMusic = document.getElementById("btnMusic");
  const btnSfx = document.getElementById("btnSfx");
  const btnTrophy = document.getElementById("btnTrophy");
  const bgmHome = document.getElementById("bgmHome");

  const starCountEl = document.getElementById("starCount");
  const statStarsEl = document.getElementById("statStars");
  const statTrophyUnlockedEl = document.getElementById("statTrophyUnlocked");
  const homeProgressFill = document.getElementById("homeProgressFill");
  const heroProgressLabel = document.getElementById("heroProgressLabel");

  const trophyModal = document.getElementById("trophyModal");
  const trophyGrid = document.getElementById("trophyGrid");
  const btnCloseTrophy = document.getElementById("btnCloseTrophy");
  const confettiLayer = document.getElementById("confettiLayer");
  const toastEl = document.getElementById("toast");

  const stageProgressFill = document.getElementById("stageProgressFill");
  const currentLevelTitle = document.getElementById("currentLevelTitle");
  const progressText = document.getElementById("progressText");
  const targetLabel = document.getElementById("targetLabel");
  const toggleGuide = document.getElementById("toggleGuide");
  const coverageFill = document.getElementById("coverageFill");
  const coverageLabel = document.getElementById("coverageLabel");
  const statusHint = document.getElementById("statusHint");
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");

  const canvasWrap = document.getElementById("canvasWrap");
  const guideCanvas = document.getElementById("guideCanvas");
  const drawCanvas = document.getElementById("drawCanvas");
  const guideCtx = guideCanvas.getContext("2d");
  const drawCtx = drawCanvas.getContext("2d");

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && typeof saved === "object") {
        return { stars: Number(saved.stars) || 0, done: saved.done || {} };
      }
    } catch (_) {}
    return { stars: 0, done: {} };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
    if (window.syncNusaStar) {
      window.syncNusaStar("menulis", state.stars);
    }
    updateStats();
  }

  function updateStats() {
    const unlocked = TROPHIES.filter((t) => state.stars >= t.req).length;
    if (starCountEl) starCountEl.textContent = state.stars;
    if (statStarsEl) statStarsEl.textContent = state.stars;
    if (statTrophyUnlockedEl) statTrophyUnlockedEl.textContent = `${unlocked}/${TROPHIES.length}`;

    const goal = 10;
    const pct = Math.min(100, Math.round((state.stars / goal) * 100));
    if (homeProgressFill) homeProgressFill.style.width = `${pct}%`;
    if (heroProgressLabel) heroProgressLabel.textContent = `${Math.min(state.stars, goal)} / ${goal} ⭐`;
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.add("hidden"), 2400);
  }

  function playTone(freq = 660, duration = 0.14) {
    if (!sfxOn) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.value = 0.08;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (_) {}
  }

  function speak(text) {
    if (!sfxOn || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "id-ID";
      utter.rate = 0.88;
      utter.pitch = 1.08;
      window.speechSynthesis.speak(utter);
    } catch (_) {}
  }

  function launchConfetti() {
    if (!confettiLayer) return;
    const colors = ["#22c55e", "#f97316", "#facc15", "#3b82f6", "#ec4899"];
    for (let i = 0; i < 28; i++) {
      const el = document.createElement("span");
      el.className = "confetti-piece";
      el.style.left = `${Math.random() * 100}%`;
      el.style.background = colors[i % colors.length];
      el.style.animationDelay = `${Math.random() * 0.35}s`;
      confettiLayer.appendChild(el);
      setTimeout(() => el.remove(), 1800);
    }
  }

  const ROUTE_KEY = "nusa_menulis_route_v1";
  function saveRoute(name, levelId = "") {
    try {
      sessionStorage.setItem(ROUTE_KEY, JSON.stringify({ view: name, level: levelId }));
    } catch (_) {}
    const hash = name === "level" && levelId ? `#level/${levelId}` : name === "menu" ? "#menu" : "#home";
    try {
      if (window.location.hash !== hash) history.replaceState(null, "", hash);
    } catch (_) {}
  }

  function showView(name) {
    viewName = name;
    homeView.classList.toggle("hidden", name !== "home");
    menuView.classList.toggle("hidden", name !== "menu");
    levelView.classList.toggle("hidden", name !== "level");
    btnBack.classList.toggle("hidden", name === "home");
    headerTitle.textContent = name === "level" && currentLevel ? currentLevel.title : "NUSA Ayo Menulis";
    saveRoute(name, name === "level" && currentLevel ? currentLevel.id : "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderTrophies() {
    trophyGrid.innerHTML = "";
    TROPHIES.forEach((t) => {
      const unlocked = state.stars >= t.req;
      const div = document.createElement("div");
      div.className = `trophy-item ${unlocked ? "unlocked" : "locked"}`;
      div.innerHTML = `
        <div class="trophy-icon">${unlocked ? t.emoji : "🔒"}</div>
        <div class="trophy-info">
          <h4>${t.name}</h4>
          <p>${t.desc}</p>
        </div>
        <span class="trophy-status">${unlocked ? "Terbuka" : `${t.req} ⭐`}</span>
      `;
      trophyGrid.appendChild(div);
    });
  }

  async function loadLevelItems(lvl) {
    try {
      const res = await fetch(lvl.file, { cache: "no-store" });
      if (!res.ok) throw new Error("not found");
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) return data;
    } catch (_) {}
    return lvl.fallback;
  }

  async function openLevel(levelId) {
    const lvl = LEVELS.find((l) => l.id === levelId);
    if (!lvl) return;
    currentLevel = lvl;
    currentItems = await loadLevelItems(lvl);
    currentIndex = 0;
    showView("level");
    currentLevelTitle.textContent = lvl.title;
    resizeCanvases();
    loadCurrentItem();
    requestAnimationFrame(() => {
      resizeCanvases();
      if (currentItems[currentIndex]) drawGuide(currentItems[currentIndex]);
    });
  }

  function resizeCanvases() {
    const rect = canvasWrap.getBoundingClientRect();
    const w = Math.max(280, Math.round(rect.width || canvasWrap.clientWidth || 320));
    const h = Math.max(210, Math.round(rect.height || Math.round(w * 0.75)));
    [guideCanvas, drawCanvas, maskCanvas].forEach((c) => {
      c.width = w;
      c.height = h;
    });
  }

  function loadCurrentItem() {
    const item = currentItems[currentIndex];
    if (!item) return;
    const total = currentItems.length;
    progressText.textContent = `${currentIndex + 1} / ${total}`;
    stageProgressFill.style.width = `${Math.round(((currentIndex + 1) / total) * 100)}%`;
    targetLabel.textContent = item.hideGuide ? "Dengar suara & tulis sendiri 🎧" : item.label;
    toggleGuide.checked = !item.hideGuide;
    btnPrev.disabled = currentIndex === 0;
    btnNext.textContent = currentIndex === total - 1 ? "Selesai 🏆" : "Lanjut ➜";
    clearDrawing();
    drawGuide(item);
    speak(item.speak || `Ayo tulis ${item.label}`);
  }

  function clearDrawing() {
    drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    coverageFill.style.width = "0%";
    coverageLabel.textContent = "0%";
    const cur = currentItems[currentIndex];
    statusHint.textContent = cur && cur.hideGuide
      ? "Dengarkan tombol 🔊 lalu tulis sendiri (centang Garis bantu jika butuh petunjuk)."
      : "Ikuti garis putus-putus dengan jarimu ya!";
  }

  function drawShapePath(ctx, type, w, h) {
    ctx.beginPath();
    if (type === "line_h") {
      ctx.moveTo(w * 0.12, h * 0.5);
      ctx.lineTo(w * 0.88, h * 0.5);
    } else if (type === "line_v") {
      ctx.moveTo(w * 0.5, h * 0.14);
      ctx.lineTo(w * 0.5, h * 0.86);
    } else if (type === "zigzag") {
      ctx.moveTo(w * 0.1, h * 0.68);
      ctx.lineTo(w * 0.3, h * 0.3);
      ctx.lineTo(w * 0.5, h * 0.68);
      ctx.lineTo(w * 0.7, h * 0.3);
      ctx.lineTo(w * 0.9, h * 0.68);
    } else if (type === "wave") {
      ctx.moveTo(w * 0.1, h * 0.5);
      ctx.bezierCurveTo(w * 0.25, h * 0.15, w * 0.35, h * 0.85, w * 0.5, h * 0.5);
      ctx.bezierCurveTo(w * 0.65, h * 0.15, w * 0.75, h * 0.85, w * 0.9, h * 0.5);
    } else if (type === "diag_r") {
      ctx.moveTo(w * 0.18, h * 0.8);
      ctx.lineTo(w * 0.82, h * 0.2);
    } else if (type === "diag_l") {
      ctx.moveTo(w * 0.18, h * 0.2);
      ctx.lineTo(w * 0.82, h * 0.8);
    } else if (type === "circle") {
      const r = Math.min(w, h) * 0.31;
      ctx.arc(w * 0.5, h * 0.5, r, -Math.PI / 2, Math.PI * 1.5);
    } else if (type === "square") {
      const s = Math.min(w, h) * 0.56;
      ctx.rect((w - s) / 2, (h - s) / 2, s, s);
    } else if (type === "triangle") {
      ctx.moveTo(w * 0.5, h * 0.18);
      ctx.lineTo(w * 0.78, h * 0.78);
      ctx.lineTo(w * 0.22, h * 0.78);
      ctx.closePath();
    } else if (type === "arch_u") {
      ctx.moveTo(w * 0.25, h * 0.25);
      ctx.lineTo(w * 0.25, h * 0.58);
      ctx.arc(w * 0.5, h * 0.58, w * 0.25, Math.PI, 0, true);
      ctx.lineTo(w * 0.75, h * 0.25);
    }
  }

  function drawGuide(item) {
    const w = guideCanvas.width;
    const h = guideCanvas.height;
    guideCtx.clearRect(0, 0, w, h);
    maskCtx.clearRect(0, 0, w, h);

    if (toggleGuide.checked) {
      guideCtx.save();
      guideCtx.strokeStyle = "#e2e8f0";
      guideCtx.lineWidth = 2;
      [0.25, 0.5, 0.75].forEach((ratio) => {
        guideCtx.beginPath();
        guideCtx.moveTo(0, h * ratio);
        guideCtx.lineTo(w, h * ratio);
        guideCtx.stroke();
      });
      guideCtx.restore();
    }

    if (item.type === "text") {
      const txt = item.text || item.label;
      let fontSize = txt.length <= 1 ? h * 0.68 : txt.length === 2 ? h * 0.48 : txt.length <= 5 ? h * 0.34 : h * 0.22;
      guideCtx.save();
      guideCtx.font = `700 ${Math.round(fontSize)}px "Fredoka", "Nunito", sans-serif`;
      const maxTextW = w * 0.88;
      const measuredW = guideCtx.measureText(txt).width;
      if (measuredW > maxTextW && measuredW > 0) {
        fontSize = Math.max(24, fontSize * (maxTextW / measuredW));
      }
      guideCtx.restore();
      const fontSpec = `700 ${Math.round(fontSize)}px "Fredoka", "Nunito", sans-serif`;

      maskCtx.save();
      maskCtx.font = fontSpec;
      maskCtx.textAlign = "center";
      maskCtx.textBaseline = "middle";
      maskCtx.fillStyle = "#000";
      maskCtx.fillText(txt, w / 2, h / 2 + fontSize * 0.03);
      maskCtx.restore();

      if (toggleGuide.checked) {
        guideCtx.save();
        guideCtx.font = fontSpec;
        guideCtx.textAlign = "center";
        guideCtx.textBaseline = "middle";
        guideCtx.fillStyle = "rgba(148, 163, 184, 0.2)";
        guideCtx.fillText(txt, w / 2, h / 2 + fontSize * 0.03);
        guideCtx.setLineDash([8, 8]);
        guideCtx.lineWidth = 3;
        guideCtx.strokeStyle = "#64748b";
        guideCtx.strokeText(txt, w / 2, h / 2 + fontSize * 0.03);
        guideCtx.restore();
      }
    } else {
      const lineW = Math.max(18, Math.round(h * 0.075));
      maskCtx.save();
      maskCtx.lineWidth = lineW;
      maskCtx.lineCap = "round";
      maskCtx.lineJoin = "round";
      maskCtx.strokeStyle = "#000";
      drawShapePath(maskCtx, item.type, w, h);
      maskCtx.stroke();
      maskCtx.restore();

      if (toggleGuide.checked) {
        guideCtx.save();
        guideCtx.lineWidth = lineW;
        guideCtx.lineCap = "round";
        guideCtx.lineJoin = "round";
        guideCtx.strokeStyle = "rgba(148, 163, 184, 0.24)";
        drawShapePath(guideCtx, item.type, w, h);
        guideCtx.stroke();
        guideCtx.setLineDash([10, 10]);
        guideCtx.lineWidth = 4;
        guideCtx.strokeStyle = "#64748b";
        drawShapePath(guideCtx, item.type, w, h);
        guideCtx.stroke();
        guideCtx.restore();

        const sqS = Math.min(w, h) * 0.56;
        const startPt =
          item.type === "line_h" ? [w * 0.12, h * 0.5] :
          item.type === "line_v" ? [w * 0.5, h * 0.14] :
          item.type === "diag_r" ? [w * 0.18, h * 0.8] :
          item.type === "diag_l" ? [w * 0.18, h * 0.2] :
          item.type === "zigzag" ? [w * 0.1, h * 0.68] :
          item.type === "wave" ? [w * 0.1, h * 0.5] :
          item.type === "square" ? [(w - sqS) / 2, (h - sqS) / 2] :
          item.type === "triangle" ? [w * 0.5, h * 0.18] :
          item.type === "arch_u" ? [w * 0.25, h * 0.25] :
          [w * 0.5, h * 0.5 - Math.min(w, h) * 0.31];

        guideCtx.save();
        guideCtx.fillStyle = "#22c55e";
        guideCtx.beginPath();
        guideCtx.arc(startPt[0], startPt[1], 11, 0, Math.PI * 2);
        guideCtx.fill();
        guideCtx.restore();
      }
    }
  }

  function getPoint(e) {
    const rect = drawCanvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (drawCanvas.width / (rect.width || 1)),
      y: (e.clientY - rect.top) * (drawCanvas.height / (rect.height || 1))
    };
  }

  function getBrushWidth() {
    const item = currentItems[currentIndex];
    const len = item && item.text ? item.text.length : 1;
    if (len >= 8) return Math.max(10, Math.round(drawCanvas.height * 0.036));
    return Math.max(18, Math.round(drawCanvas.height * 0.075));
  }

  function startDraw(e) {
    e.preventDefault();
    if (drawCanvas.setPointerCapture && e.pointerId !== undefined) {
      try { drawCanvas.setPointerCapture(e.pointerId); } catch (_) {}
    }
    isDrawing = true;
    lastPt = getPoint(e);
    drawCtx.beginPath();
    drawCtx.fillStyle = brushColor;
    drawCtx.arc(lastPt.x, lastPt.y, getBrushWidth() / 2, 0, Math.PI * 2);
    drawCtx.fill();
  }

  function moveDraw(e) {
    if (!isDrawing) return;
    e.preventDefault();
    const pt = getPoint(e);
    drawCtx.save();
    drawCtx.strokeStyle = brushColor;
    drawCtx.lineWidth = getBrushWidth();
    drawCtx.lineCap = "round";
    drawCtx.lineJoin = "round";
    drawCtx.beginPath();
    drawCtx.moveTo(lastPt.x, lastPt.y);
    drawCtx.lineTo(pt.x, pt.y);
    drawCtx.stroke();
    drawCtx.restore();
    lastPt = pt;
  }

  function endDraw() {
    if (!isDrawing) return;
    isDrawing = false;
    lastPt = null;
    checkCoverage(false);
  }

  function checkCoverage(isManual) {
    const w = maskCanvas.width;
    const h = maskCanvas.height;
    if (!w || !h) return;

    const maskData = maskCtx.getImageData(0, 0, w, h).data;
    const drawData = drawCtx.getImageData(0, 0, w, h).data;
    let targetPixels = 0;
    let hitPixels = 0;
    const step = 4;

    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        const idx = (y * w + x) * 4 + 3;
        if (maskData[idx] > 40) {
          targetPixels++;
          if (drawData[idx] > 40) hitPixels++;
        }
      }
    }

    const ratio = targetPixels > 0 ? hitPixels / targetPixels : 0;
    const pct = Math.min(100, Math.round((ratio / MIN_COVERAGE) * 100));
    coverageFill.style.width = `${pct}%`;
    coverageLabel.textContent = `${pct}%`;

    if (ratio >= MIN_COVERAGE) {
      statusHint.textContent = "Hebat! Tulisanmu sudah rapi. Klik Lanjut ya!";
      const gotStar = markItemDone();
      if (isManual || gotStar) {
        playTone(784, 0.16);
        launchConfetti();
        speak("Hebat sekali! Kamu pintar menulis!");
      }
    } else if (isManual) {
      playTone(320, 0.12);
      statusHint.textContent = "Sedikit lagi! Tebalkan bagian yang masih kosong ya.";
      showToast("Ayo tebalkan sedikit lagi 💪");
    }
  }

  function markItemDone() {
    const item = currentItems[currentIndex];
    if (!item || !currentLevel) return false;
    if (!state.done[currentLevel.id]) state.done[currentLevel.id] = [];
    if (!state.done[currentLevel.id].includes(item.label)) {
      state.done[currentLevel.id].push(item.label);
      state.stars += 1;
      saveState();
      showToast("⭐ +1 Bintang didapat!");
      return true;
    }
    return false;
  }

  // Event Binding
  function on(el, event, handler) {
    if (el) el.addEventListener(event, handler);
  }

  on(document.getElementById("btnStartLearn"), "click", () => {
    playTone(587, 0.08);
    showView("menu");
  });
  on(document.getElementById("btnStartBottom"), "click", () => {
    playTone(587, 0.08);
    showView("menu");
  });
  on(document.getElementById("btnScrollProfile"), "click", () => {
    const sec = document.getElementById("profileSection");
    if (sec) sec.scrollIntoView({ behavior: "smooth" });
  });

  on(btnBack, "click", () => {
    if (viewName === "level") showView("menu");
    else showView("home");
  });
  on(brandHome, "click", () => showView("home"));

  document.querySelectorAll(".menu-card").forEach((card) => {
    card.addEventListener("click", () => {
      playTone(660, 0.08);
      openLevel(card.dataset.level);
    });
  });

  on(btnMusic, "click", async () => {
    if (!musicOn) {
      try {
        await bgmHome.play();
        musicOn = true;
        btnMusic.classList.remove("muted");
        showToast("🎵 Musik beranda aktif");
      } catch (_) {
        showToast("File musik_beranda.mp3 belum ada / diblokir browser.");
      }
    } else {
      bgmHome.pause();
      musicOn = false;
      btnMusic.classList.add("muted");
      showToast("🔇 Musik dimatikan");
    }
  });

  on(btnSfx, "click", () => {
    sfxOn = !sfxOn;
    btnSfx.classList.toggle("muted", !sfxOn);
    btnSfx.textContent = sfxOn ? "🔊" : "🔇";
    showToast(sfxOn ? "🔊 Efek suara aktif" : "🔇 Efek suara dimatikan");
  });

  on(btnTrophy, "click", () => {
    renderTrophies();
    trophyModal.classList.remove("hidden");
  });
  on(btnCloseTrophy, "click", () => trophyModal.classList.add("hidden"));
  on(trophyModal, "click", (e) => {
    if (e.target === trophyModal) trophyModal.classList.add("hidden");
  });

  on(drawCanvas, "pointerdown", startDraw);
  on(drawCanvas, "pointermove", moveDraw);
  on(drawCanvas, "pointerup", endDraw);
  on(drawCanvas, "pointercancel", endDraw);
  window.addEventListener("pointerup", endDraw);

  on(document.getElementById("btnClear"), "click", () => {
    clearDrawing();
    showToast("🧽 Kanvas dibersihkan");
  });
  on(document.getElementById("btnCheck"), "click", () => checkCoverage(true));
  on(document.getElementById("btnSpeak"), "click", () => {
    const item = currentItems[currentIndex];
    if (item) speak(item.speak || `Ayo tulis ${item.label}`);
  });

  on(btnPrev, "click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      loadCurrentItem();
    } else {
      showToast("Sudah di latihan pertama");
    }
  });

  on(btnNext, "click", () => {
    if (currentIndex < currentItems.length - 1) {
      currentIndex++;
      loadCurrentItem();
    } else {
      launchConfetti();
      speak("Selamat! Kamu sudah menyelesaikan level ini!");
      showToast("🏆 Level selesai! Hebat!");
      showView("menu");
    }
  });

  on(toggleGuide, "change", () => {
    if (currentItems[currentIndex]) drawGuide(currentItems[currentIndex]);
  });

  document.querySelectorAll(".color-dot").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".color-dot").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      brushColor = btn.dataset.color;
      showToast("🎨 Warna kuas diganti");
    });
  });

  window.addEventListener("resize", () => {
    if (viewName === "level" && currentItems[currentIndex]) {
      resizeCanvases();
      drawGuide(currentItems[currentIndex]);
    }
  });

  updateStats();
  btnMusic.classList.add("muted");
  (function restoreRoute() {
    const h = (window.location.hash || "").replace(/^#/, "");
    if (h.startsWith("level/")) {
      const lid = h.slice(6);
      if (LEVELS.some((l) => l.id === lid)) { openLevel(lid); return; }
    } else if (h === "menu") {
      showView("menu");
      return;
    }
    try {
      const r = JSON.parse(sessionStorage.getItem(ROUTE_KEY) || "null");
      if (r && r.view === "level" && r.level && LEVELS.some((l) => l.id === r.level)) {
        openLevel(r.level);
        return;
      } else if (r && r.view === "menu") {
        showView("menu");
        return;
      }
    } catch (_) {}
    showView("home");
  })();
})();
