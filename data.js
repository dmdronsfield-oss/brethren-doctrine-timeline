// Doctrine data for the timeline. Years are AD. Edit freely; index.html renders whatever is here.
// start = first clear witness; def = formal definition; end = year dropped in this line;
// firstDrop = year first abandoned anywhere (shown as a diamond); revived = year taken up again.
// Lanes: kept, form, dropped, added, late (Catholic late definitions, off by default).
window.TIMELINE = {
  "title": "Received, dropped, added",
  "subtitle": "Doctrines in the Exclusive Brethren line, from the apostles to Kelly-Lowe-Glanton",
  "lanes": {
    "kept": {
      "label": "Kept",
      "short": "Kept",
      "desc": "Ancient doctrines the Brethren still hold, received through the Church."
    },
    "form": {
      "label": "Form kept, meaning dropped",
      "short": "Form only",
      "desc": "The practice survives but its historic meaning was dropped."
    },
    "dropped": {
      "label": "Dropped",
      "short": "Dropped",
      "desc": "Held from the early centuries; dropped in this line, which runs through the Church of England. A diamond marks where the doctrine was first abandoned elsewhere. The dashed line shows it still held by the Catholic Church."
    },
    "added": {
      "label": "Added",
      "short": "Added",
      "desc": "No witness before the date shown. Andrew Miller, The Brethren (1879): \"From the end of the first, down to the beginning of the nineteenth century, no theological writer seems to have brought these precious truths before the church.\""
    },
    "late": {
      "label": "Defined late (Catholic)",
      "short": "Defined late",
      "desc": "Not this line. Catholic doctrines with early seeds but late formal definitions, shown with the same rule: light from first witness to definition, solid after."
    }
  },
  "markers": [
    {
      "year": 325,
      "label": "Nicaea"
    },
    {
      "year": 381,
      "label": "Constantinople"
    },
    {
      "year": 451,
      "label": "Chalcedon"
    },
    {
      "year": 1517,
      "label": "Reformation"
    },
    {
      "year": 1827,
      "label": "Darby"
    },
    {
      "year": 1848,
      "label": "Bethesda"
    }
  ],
  "lineage": [
    {
      "from": 33,
      "to": 1534,
      "label": "Catholic Church",
      "detail": "One Church in England until the breach with Rome."
    },
    {
      "from": 1534,
      "to": 1827,
      "label": "Church of England and Ireland",
      "detail": "Darby ordained deacon 1825, priest 1826, Church of Ireland."
    },
    {
      "from": 1827,
      "to": 1848,
      "label": "Brethren",
      "detail": "Dublin breaking of bread 1827 to 1829; Plymouth 1831."
    },
    {
      "from": 1848,
      "to": 2026,
      "label": "Exclusive Brethren",
      "detail": "Bethesda 1848. Divisions: Kelly 1881, Lowe 1890, Glanton 1908. Reunions 1926 to 1974 brought Kelly, Lowe and Glanton together."
    }
  ],
  "doctrines": [
    {
      "id": "trinity",
      "name": "The Trinity",
      "lane": "kept",
      "start": 180,
      "def": 381,
      "startLabel": "c. 180, Theophilus",
      "defLabel": "325 Nicaea; 381 Constantinople",
      "summary": "One God in three Persons. The word first appears c. 180; the doctrine is defined at Nicaea (325) and Constantinople (381).",
      "witnesses": [
        {
          "date": "c. 180",
          "who": "Theophilus of Antioch",
          "work": "To Autolycus 2.15",
          "quote": "the three days which were before the luminaries, are types of the Trinity, of God, and His Word, and His wisdom.",
          "url": "https://www.newadvent.org/fathers/02042.htm"
        },
        {
          "date": "c. 213",
          "who": "Tertullian",
          "work": "Against Praxeas 2",
          "quote": "the mystery of the dispensation is still guarded, which distributes the Unity into a Trinity",
          "url": "https://www.newadvent.org/fathers/0317.htm"
        },
        {
          "date": "381",
          "who": "Council of Constantinople",
          "work": "Creed",
          "quote": "the Lord and Giver of life, who proceeds from the Father, who with the Father and the Son together is worshipped and glorified",
          "url": "https://www.newadvent.org/fathers/3808.htm"
        }
      ],
      "brethren": "Held without reserve. The definition the Brethren hold is the one the councils gave."
    },
    {
      "id": "deity",
      "name": "Deity of Christ",
      "lane": "kept",
      "start": 107,
      "def": 325,
      "startLabel": "c. 107, Ignatius",
      "defLabel": "325 Nicaea",
      "summary": "Christ is true God, of one substance with the Father.",
      "witnesses": [
        {
          "date": "c. 107",
          "who": "Ignatius of Antioch",
          "work": "Ephesians 7",
          "quote": "There is one Physician who is possessed both of flesh and spirit; both made and not made; God existing in flesh",
          "url": "https://www.newadvent.org/fathers/0104.htm"
        },
        {
          "date": "325",
          "who": "Council of Nicaea",
          "work": "Creed",
          "quote": "the only-begotten of his Father, of the substance of the Father, God of God, Light of Light, very God of very God",
          "url": "https://www.newadvent.org/fathers/3801.htm"
        }
      ],
      "brethren": "Held without reserve."
    },
    {
      "id": "natures",
      "name": "Two natures in one Person",
      "lane": "kept",
      "start": 107,
      "def": 451,
      "startLabel": "c. 107, Ignatius",
      "defLabel": "451 Chalcedon",
      "summary": "Christ is one Person in two natures, divine and human.",
      "witnesses": [
        {
          "date": "c. 107",
          "who": "Ignatius of Antioch",
          "work": "Ephesians 7",
          "quote": "both made and not made; God existing in flesh; true life in death; both of Mary and of God",
          "url": "https://www.newadvent.org/fathers/0104.htm"
        },
        {
          "date": "451",
          "who": "Council of Chalcedon",
          "work": "Definition of the Faith",
          "quote": "in Two Natures unconfusedly, unchangeably, indivisibly, inseparably",
          "url": "https://en.wikipedia.org/wiki/Chalcedonian_Definition"
        }
      ],
      "brethren": "Held without reserve."
    },
    {
      "id": "virgin-birth",
      "name": "Virgin birth",
      "lane": "kept",
      "start": 107,
      "def": 381,
      "startLabel": "c. 107, Ignatius",
      "defLabel": "381 Creed",
      "summary": "Christ was conceived by the Holy Spirit and born of the Virgin Mary.",
      "witnesses": [
        {
          "date": "c. 107",
          "who": "Ignatius of Antioch",
          "work": "Ephesians 19",
          "quote": "Now the virginity of Mary was hidden from the prince of this world, as was also her offspring, and the death of the Lord",
          "url": "https://www.newadvent.org/fathers/0104.htm"
        },
        {
          "date": "381",
          "who": "Council of Constantinople",
          "work": "Creed",
          "text": "Incarnate by the Holy Spirit of the Virgin Mary.",
          "url": "https://www.newadvent.org/fathers/3808.htm"
        }
      ],
      "brethren": "Held without reserve."
    },
    {
      "id": "creed-rest",
      "name": "The rest of the Creed",
      "lane": "kept",
      "start": 107,
      "def": 381,
      "startLabel": "c. 107, Ignatius",
      "defLabel": "325 and 381",
      "summary": "Creation, the cross, the resurrection, the ascension, the return to judge, the resurrection of the dead and the life of the world to come.",
      "witnesses": [
        {
          "date": "c. 107",
          "who": "Ignatius of Antioch",
          "work": "Trallians 9",
          "quote": "He was truly persecuted under Pontius Pilate; He was truly crucified, and [truly] died... He was also truly raised from the dead",
          "url": "https://www.newadvent.org/fathers/0106.htm"
        },
        {
          "date": "381",
          "who": "Council of Constantinople",
          "work": "Creed",
          "text": "He shall come again with glory to judge the living and the dead.",
          "url": "https://www.newadvent.org/fathers/3808.htm"
        }
      ],
      "brethren": "Held. The Brethren divide Christ's one return into two comings, first for His saints and later with them; see the rapture."
    },
    {
      "id": "canon-nt",
      "name": "27-book New Testament",
      "lane": "kept",
      "start": 180,
      "def": 397,
      "startLabel": "c. 180, the four Gospels in Irenaeus",
      "defLabel": "367 Athanasius; 393 Hippo; 397 Carthage",
      "summary": "The New Testament as 27 books. The list is first given whole by Athanasius in 367 and fixed by the African councils of 393 and 397.",
      "witnesses": [
        {
          "date": "c. 180",
          "who": "Irenaeus",
          "work": "Against Heresies 3.11.8",
          "quote": "It is not possible that the Gospels can be either more or fewer in number than they are.",
          "url": "https://www.newadvent.org/fathers/0103311.htm"
        },
        {
          "date": "367",
          "who": "Athanasius",
          "work": "Festal Letter 39",
          "quote": "These are fountains of salvation... Let no man add to these, neither let him take ought from these.",
          "url": "https://www.newadvent.org/fathers/2806039.htm"
        }
      ],
      "brethren": "Held without reserve. The list the Brethren use is the list the councils fixed."
    },
    {
      "id": "lords-day",
      "name": "Weekly Lord's Supper on Sunday",
      "lane": "kept",
      "start": 100,
      "startLabel": "c. 100, Didache",
      "summary": "The Church gathers on the Lord's day to break bread.",
      "witnesses": [
        {
          "date": "c. 100",
          "who": "Didache",
          "work": "14",
          "quote": "But every Lord's day gather yourselves together, and break bread, and give thanksgiving after having confessed your transgressions, that your sacrifice may be pure.",
          "url": "https://www.newadvent.org/fathers/0714.htm"
        },
        {
          "date": "c. 155",
          "who": "Justin Martyr",
          "work": "First Apology 67",
          "quote": "on the day called Sunday, all who live in cities or in the country gather together to one place",
          "url": "https://www.newadvent.org/fathers/0126.htm"
        }
      ],
      "brethren": "Kept. The Breaking of Bread every Lord's day is the centre of Brethren worship. The same Didache passage calls it a sacrifice.",
      "darby": {
        "date": "1879",
        "work": "Andrew Miller, The Brethren",
        "quote": "The breaking of bread, which the Brethren observe every Lord's day morning, is the highest expression of the church's unity.",
        "url": "https://www.stempublishing.com/authors/miller/Brethren.html",
        "who": "Andrew Miller"
      }
    },
    {
      "id": "household-baptism",
      "name": "Infant (household) baptism",
      "lane": "form",
      "start": 180,
      "end": 1827,
      "startLabel": "c. 180, Irenaeus",
      "endLabel": "1820s, meaning changed",
      "summary": "Exclusive Brethren baptise their households, infants included, but deny that baptism gives new life.",
      "witnesses": [
        {
          "date": "c. 180",
          "who": "Irenaeus",
          "work": "Against Heresies 2.22.4",
          "quote": "He came to save all through means of Himself; all, I say, who through Him are born again to God, infants, and children, and boys, and youths, and old men.",
          "url": "https://www.newadvent.org/fathers/0103222.htm"
        },
        {
          "date": "c. 244",
          "who": "Origen",
          "work": "Commentary on Romans 5.9",
          "quote": "The Church received from the apostles the tradition of giving baptism even to infants."
        },
        {
          "date": "253",
          "who": "Cyprian and the Council of Carthage",
          "work": "Epistle 58",
          "quote": "the mercy and grace of God is not to be refused to any one born of man",
          "url": "https://www.newadvent.org/fathers/050658.htm"
        }
      ],
      "darby": {
        "date": "undated letter",
        "work": "Baptism: not the communication of life",
        "quote": "Baptism is not communication of life.",
        "url": "https://www.stempublishing.com/authors/darby/ECCLESIA/20018E.html"
      },
      "brethren": "The rite is kept; its meaning, new birth, is denied."
    },
    {
      "id": "creeds",
      "name": "The creeds, said and held as a rule of faith",
      "lane": "dropped",
      "start": 200,
      "def": 381,
      "end": 1827,
      "startLabel": "c. 200, Old Roman Creed",
      "defLabel": "325 and 381",
      "endLabel": "1827, Darby",
      "summary": "The Church says the creeds in worship and holds them as the rule of faith. The Brethren believe what the creeds say, but never say them and give them no authority.",
      "witnesses": [
        {
          "date": "c. 200",
          "who": "Old Roman Creed",
          "work": "baptismal profession, the ancestor of the Apostles' Creed",
          "quote": "I believe in God the Father almighty; and in Christ Jesus His only Son, our Lord"
        },
        {
          "date": "381",
          "who": "Council of Constantinople",
          "work": "Creed",
          "quote": "one, holy, catholic and apostolic Church",
          "url": "https://www.newadvent.org/fathers/3808.htm"
        }
      ],
      "brethren": "The content is held (see the rest of the Creed); the creeds are not said and carry no authority.",
      "firstDrop": 1650,
      "firstDropLabel": "c. 1650, the Quakers",
      "dropBy": "The Quakers set creeds aside about 1650. The Church of England said the Apostles' and Nicene Creeds at every Morning Prayer and Communion. Darby left that use behind in 1827."
    },
    {
      "id": "real-presence",
      "name": "Real Presence",
      "lane": "dropped",
      "start": 107,
      "def": 1215,
      "end": 1552,
      "startLabel": "c. 107, Ignatius",
      "defLabel": "1215 Lateran IV",
      "endLabel": "1552, second Prayer Book",
      "summary": "The bread and wine become the body and blood of Christ. Luther kept it; Zwingli dropped it in 1525. The Brethren hold a memorial view.",
      "witnesses": [
        {
          "date": "c. 107",
          "who": "Ignatius of Antioch",
          "work": "Smyrnaeans 7",
          "quote": "They abstain from the Eucharist and from prayer, because they confess not the Eucharist to be the flesh of our Saviour Jesus Christ, which suffered for our sins",
          "url": "https://www.newadvent.org/fathers/0109.htm"
        },
        {
          "date": "c. 155",
          "who": "Justin Martyr",
          "work": "First Apology 66",
          "quote": "not as common bread and common drink do we receive these... the food which is blessed by the prayer of His word... is the flesh and blood of that Jesus who was made flesh.",
          "url": "https://www.newadvent.org/fathers/0126.htm"
        }
      ],
      "dropBy": "First abandoned by Zwingli, 1525. Luther kept it (Marburg, 1529). The Church of England moved to a spiritual presence in Cranmer's 1552 Prayer Book and Article 28 (1563). The Brethren hold a memorial view.",
      "darby": {
        "date": "undated",
        "work": "In reply to some questions on the Lord's Supper",
        "quote": "This institution presents to us the death of Christ, a dead Christ, His body broken and His blood shed; but there exists no dead Christ.",
        "url": "https://www.stempublishing.com/authors/darby/ECCLESIA/20020E.html"
      },
      "brethren": "A memorial of the death of Christ.",
      "firstDrop": 1525,
      "firstDropLabel": "1525, Zwingli"
    },
    {
      "id": "sacrifice",
      "name": "The Eucharist as sacrifice",
      "lane": "dropped",
      "start": 100,
      "def": 1562,
      "end": 1549,
      "startLabel": "c. 100, Didache",
      "defLabel": "1562 Trent",
      "endLabel": "1549, first Prayer Book",
      "summary": "The Eucharist is the pure offering foretold in Malachi 1:11.",
      "witnesses": [
        {
          "date": "c. 100",
          "who": "Didache",
          "work": "14",
          "quote": "that your sacrifice may be pure... For this is that which was spoken by the Lord: In every place and time offer to me a pure sacrifice",
          "url": "https://www.newadvent.org/fathers/0714.htm"
        },
        {
          "date": "c. 180",
          "who": "Irenaeus",
          "work": "Against Heresies 4.17.5",
          "quote": "the new oblation of the new covenant; which the Church receiving from the apostles, offers to God throughout all the world",
          "url": "https://www.newadvent.org/fathers/0103417.htm"
        }
      ],
      "dropBy": "First rejected by Luther, The Babylonian Captivity of the Church (1520). The English Mass was replaced by the 1549 Prayer Book; Article 31 (1563) rejects 'the sacrifices of Masses'.",
      "brethren": "Rejected.",
      "firstDrop": 1520,
      "firstDropLabel": "1520, Luther"
    },
    {
      "id": "regeneration",
      "name": "Baptismal regeneration",
      "lane": "dropped",
      "start": 155,
      "end": 1827,
      "startLabel": "c. 155, Justin",
      "endLabel": "1827, Darby",
      "summary": "Baptism is the washing of new birth. Zwingli abandoned it first; Luther and the Church of England kept it; the Brethren dropped it.",
      "witnesses": [
        {
          "date": "c. 155",
          "who": "Justin Martyr",
          "work": "First Apology 61",
          "quote": "Then they are brought by us where there is water, and are regenerated in the same manner in which we were ourselves regenerated.",
          "url": "https://www.newadvent.org/fathers/0126.htm"
        },
        {
          "date": "c. 180",
          "who": "Irenaeus",
          "work": "Against Heresies 2.22.4",
          "quote": "all, I say, who through Him are born again to God, infants, and children",
          "url": "https://www.newadvent.org/fathers/0103222.htm"
        },
        {
          "date": "1662",
          "who": "Book of Common Prayer",
          "work": "Public Baptism of Infants",
          "quote": "Seeing now, dearly beloved brethren, that this child is regenerate"
        }
      ],
      "dropBy": "First abandoned by Zwingli and the Anabaptists in the 1520s. Luther kept it. So did the Church of England: the Prayer Book says 'this child is regenerate'. Darby dropped it.",
      "darby": {
        "date": "undated letter",
        "work": "Baptism: not the communication of life",
        "quote": "Baptism is not communication of life.",
        "url": "https://www.stempublishing.com/authors/darby/ECCLESIA/20018E.html"
      },
      "brethren": "Rejected.",
      "firstDrop": 1525,
      "firstDropLabel": "1520s, Zwingli and the Anabaptists"
    },
    {
      "id": "succession",
      "name": "Bishops and apostolic succession",
      "lane": "dropped",
      "start": 96,
      "end": 1827,
      "startLabel": "c. 96, Clement of Rome",
      "endLabel": "1827, Darby",
      "summary": "The apostles appointed bishops and provided for their succession. The Church of England kept bishops; Darby gave them up.",
      "witnesses": [
        {
          "date": "c. 96",
          "who": "Clement of Rome",
          "work": "1 Clement 44",
          "quote": "they appointed those already mentioned, and afterwards gave instructions, that when these should fall asleep, other approved men should succeed them in their ministry.",
          "url": "https://www.newadvent.org/fathers/1010.htm"
        },
        {
          "date": "c. 107",
          "who": "Ignatius of Antioch",
          "work": "Smyrnaeans 8",
          "quote": "Wherever the bishop shall appear, there let the multitude also be; even as, wherever Jesus Christ is, there is the Catholic Church.",
          "url": "https://www.newadvent.org/fathers/0109.htm"
        },
        {
          "date": "c. 180",
          "who": "Irenaeus",
          "work": "Against Heresies 3.3.1",
          "quote": "we are in a position to reckon up those who were by the apostles instituted bishops in the Churches, and the succession of these men to our own times",
          "url": "https://www.newadvent.org/fathers/0103303.htm"
        }
      ],
      "dropBy": "First abandoned by the Reformed churches in the 1520s. The Church of England kept bishops in succession. Darby, a priest of the Church of Ireland, left that ministry from 1827.",
      "darby": {
        "date": "undated",
        "work": "Episcopacy: what ground is there in Scripture or History...",
        "quote": "it is perfectly clear that in scripture bishops and elders are the same thing",
        "url": "https://www.stempublishing.com/authors/darby/ECCLESIA/20024E.html"
      },
      "brethren": "Rejected: no bishops and no succession.",
      "firstDrop": 1525,
      "firstDropLabel": "1520s, Zwingli"
    },
    {
      "id": "ministry",
      "name": "Ordained ministry",
      "lane": "dropped",
      "start": 96,
      "end": 1827,
      "startLabel": "c. 96, Clement of Rome",
      "endLabel": "1827 to 1828, Darby",
      "summary": "An ordered ministry of bishops, presbyters and deacons. Every Reformer kept an ordained ministry; the Brethren dropped it.",
      "witnesses": [
        {
          "date": "c. 96",
          "who": "Clement of Rome",
          "work": "1 Clement 42",
          "quote": "they appointed the first-fruits [of their labours], having first proved them by the Spirit, to be bishops and deacons of those who should afterwards believe.",
          "url": "https://www.newadvent.org/fathers/1010.htm"
        },
        {
          "date": "c. 107",
          "who": "Ignatius of Antioch",
          "work": "Magnesians 6",
          "quote": "your bishop presides in the place of God, and your presbyters in the place of the assembly of the apostles, along with your deacons",
          "url": "https://www.newadvent.org/fathers/0105.htm"
        }
      ],
      "dropBy": "Every Reformer kept an ordained ministry. The Quakers abandoned it about 1650. Darby dropped it in 1827 to 1828.",
      "darby": {
        "date": "c. 1834, published later",
        "work": "The Notion of a Clergyman",
        "quote": "The Notion of a Clergyman, dispensationally the sin against the Holy Ghost.",
        "url": "https://www.stempublishing.com/authors/darby/ECCLESIA/01003E.html"
      },
      "brethren": "No clergy. Open ministry under the guidance of the Spirit.",
      "firstDrop": 1650,
      "firstDropLabel": "c. 1650, the Quakers"
    },
    {
      "id": "visible-church",
      "name": "One visible Church",
      "lane": "dropped",
      "start": 107,
      "def": 381,
      "end": 1828,
      "startLabel": "c. 107, Ignatius",
      "defLabel": "381 Creed",
      "endLabel": "1828, Darby",
      "summary": "The Church is one visible body. The Reformers held it too; Darby replaced it with the ruin of the Church.",
      "witnesses": [
        {
          "date": "c. 107",
          "who": "Ignatius of Antioch",
          "work": "Smyrnaeans 8",
          "quote": "wherever Jesus Christ is, there is the Catholic Church.",
          "url": "https://www.newadvent.org/fathers/0109.htm"
        },
        {
          "date": "251",
          "who": "Cyprian",
          "work": "On the Unity of the Church 6",
          "quote": "He can no longer have God for his Father, who has not the Church for his mother.",
          "url": "https://www.newadvent.org/fathers/050701.htm"
        },
        {
          "date": "1646",
          "who": "Westminster Confession",
          "work": "25.2",
          "quote": "The visible Church, which is also catholic or universal under the gospel... out of which there is no ordinary possibility of salvation."
        }
      ],
      "dropBy": "Darby, 1828. Even the Westminster divines still held a visible catholic Church.",
      "darby": {
        "date": "1828",
        "work": "Considerations on the Nature and Unity of the Church of Christ",
        "quote": "Where two or three are gathered together in His name, His name is recorded there for blessing",
        "url": "https://www.stempublishing.com/authors/darby/ECCLESIA/01002E.html"
      },
      "brethren": "The visible Church is in ruins; unity is found in gathering to the Lord's name apart from it."
    },
    {
      "id": "confession",
      "name": "Confession and absolution",
      "lane": "dropped",
      "start": 100,
      "def": 1215,
      "end": 1827,
      "startLabel": "c. 100, Didache",
      "defLabel": "1215 Lateran IV",
      "endLabel": "1827, Darby",
      "summary": "Sins confessed are forgiven through the Church's ministers. The Church of England kept a form of absolution until this line left it.",
      "witnesses": [
        {
          "date": "c. 100",
          "who": "Didache",
          "work": "4",
          "quote": "In the church you shall acknowledge your transgressions",
          "url": "https://www.newadvent.org/fathers/0714.htm"
        },
        {
          "date": "251",
          "who": "Cyprian",
          "work": "On the Lapsed 29",
          "quote": "each one should confess his own sin, while he who has sinned is still in this world, while his confession may be received, while the satisfaction and remission made by the priests are pleasing to the Lord.",
          "url": "https://www.newadvent.org/fathers/050703.htm"
        },
        {
          "date": "1530",
          "who": "Augsburg Confession",
          "work": "Article 11",
          "quote": "Private Absolution ought to be retained in the churches"
        },
        {
          "date": "1662",
          "who": "Book of Common Prayer",
          "work": "Visitation of the Sick",
          "quote": "by his authority committed to me, I absolve thee from all thy sins"
        }
      ],
      "dropBy": "First abandoned by Zwingli and the Reformed churches. The Lutherans kept private absolution, and the Church of England kept a form of absolution in the Visitation of the Sick. Darby dropped it.",
      "brethren": "Rejected.",
      "firstDrop": 1525,
      "firstDropLabel": "1520s, Zwingli"
    },
    {
      "id": "dead",
      "name": "Prayer for the dead",
      "lane": "dropped",
      "start": 190,
      "end": 1552,
      "startLabel": "c. 190, Abercius",
      "endLabel": "1552, second Prayer Book",
      "summary": "The Church prays and offers for the faithful departed.",
      "witnesses": [
        {
          "date": "c. 190",
          "who": "Epitaph of Abercius",
          "work": "Hierapolis",
          "quote": "Let every friend who observes this pray for me.",
          "url": "https://en.wikipedia.org/wiki/Inscription_of_Abercius"
        },
        {
          "date": "c. 211",
          "who": "Tertullian",
          "work": "The Chaplet 3",
          "quote": "As often as the anniversary comes round, we make offerings for the dead as birthday honours.",
          "url": "https://www.newadvent.org/fathers/0304.htm"
        }
      ],
      "dropBy": "First rejected by Zwingli's Sixty-Seven Articles (1523). The Church of England removed prayers for the dead from the 1552 Prayer Book.",
      "brethren": "Rejected.",
      "firstDrop": 1523,
      "firstDropLabel": "1523, Zwingli"
    },
    {
      "id": "saints",
      "name": "Intercession of the saints",
      "lane": "dropped",
      "start": 233,
      "end": 1549,
      "startLabel": "c. 233, Origen",
      "endLabel": "1549, first Prayer Book",
      "summary": "The saints in heaven pray for the Church on earth.",
      "witnesses": [
        {
          "date": "c. 233",
          "who": "Origen",
          "work": "On Prayer 11",
          "text": "Teaches that the saints who have died pray alongside those still on earth."
        },
        {
          "date": "3rd century",
          "who": "Roman catacomb inscriptions",
          "work": "",
          "text": "Graffiti ask the martyrs Peter and Paul to pray for the writers."
        }
      ],
      "dropBy": "First rejected by Zwingli (1523). The 1549 Prayer Book dropped the invocation of saints; Article 22 (1563) calls it 'a fond thing, vainly invented'.",
      "brethren": "Rejected.",
      "firstDrop": 1523,
      "firstDropLabel": "1523, Zwingli"
    },
    {
      "id": "ever-virgin",
      "name": "Mary ever-virgin",
      "lane": "dropped",
      "start": 150,
      "def": 553,
      "end": 1800,
      "startLabel": "c. 150, Protoevangelium of James",
      "defLabel": "553 Constantinople II",
      "endLabel": "no single date",
      "summary": "Mary remained a virgin all her life. Luther and Zwingli still affirmed it; it fell out of Protestant teaching later, at no single date.",
      "witnesses": [
        {
          "date": "c. 150",
          "who": "Protoevangelium of James",
          "work": "19 to 20",
          "text": "Narrates Mary's virginity in childbirth.",
          "url": "https://www.newadvent.org/fathers/0847.htm"
        },
        {
          "date": "553",
          "who": "Second Council of Constantinople",
          "work": "Anathemas",
          "text": "Calls Mary 'ever-virgin'.",
          "url": "https://www.newadvent.org/fathers/3812.htm"
        }
      ],
      "dropBy": "No single date. Luther and Zwingli affirmed it; later Protestantism let it go. The bar ends at 1800 to mark a gradual loss.",
      "brethren": "Not held.",
      "approx": true
    },
    {
      "id": "theotokos",
      "name": "Mary, Mother of God",
      "lane": "dropped",
      "start": 382,
      "def": 431,
      "end": 1827,
      "startLabel": "c. 382, Gregory Nazianzen",
      "defLabel": "431 Ephesus",
      "endLabel": "1827, Darby",
      "summary": "Mary is Mother of God because the one she bore is God. Defined at Ephesus against Nestorius. Luther and the Church of England kept the title; Darby refused it.",
      "witnesses": [
        {
          "date": "c. 382",
          "who": "Gregory Nazianzen",
          "work": "Letter 101, to Cledonius",
          "quote": "If anyone does not believe that Holy Mary is the Mother of God, he is severed from the Godhead.",
          "url": "https://www.newadvent.org/fathers/3103a.htm"
        },
        {
          "date": "431",
          "who": "Council of Ephesus",
          "work": "",
          "quote": "they ventured to call the Holy Virgin, the Mother of God",
          "url": "https://www.newadvent.org/fathers/3810.htm"
        }
      ],
      "darby": {
        "date": "undated",
        "work": "Miscellaneous writings",
        "quote": "I do not accept the title even of the Mother of God.",
        "url": "https://www.stempublishing.com/authors/darby/MISCELLA/34004E.html"
      },
      "dropBy": "Kept by Luther and by the Church of England, which received Ephesus with the first four councils. Darby refused the title.",
      "brethren": "The title is refused."
    },
    {
      "id": "confirmation",
      "name": "Confirmation",
      "lane": "dropped",
      "start": 200,
      "end": 1827,
      "startLabel": "c. 200, Tertullian",
      "endLabel": "1827, Darby",
      "firstDrop": 1525,
      "firstDropLabel": "1520s, the Reformed",
      "summary": "After baptism the bishop lays on hands for the gift of the Holy Spirit. The Church of England kept the rite.",
      "witnesses": [
        {
          "date": "c. 200",
          "who": "Tertullian",
          "work": "On Baptism 8",
          "quote": "the hand is laid on us, invoking and inviting the Holy Spirit through benediction.",
          "url": "https://www.newadvent.org/fathers/0321.htm"
        },
        {
          "date": "c. 256",
          "who": "Cyprian",
          "work": "Epistle 72",
          "quote": "they who are baptized in the Church are brought to the prelates of the Church, and by our prayers and by the imposition of hands obtain the Holy Spirit",
          "url": "https://www.newadvent.org/fathers/050672.htm"
        }
      ],
      "dropBy": "The Reformers denied it was a sacrament, but Lutherans and the Church of England kept the rite (the Prayer Book's Order of Confirmation). Darby dropped it.",
      "brethren": "Not practised."
    },
    {
      "id": "deutero",
      "name": "Deuterocanonical books",
      "lane": "dropped",
      "start": 393,
      "def": 1546,
      "end": 1563,
      "startLabel": "393 Hippo; 397 Carthage",
      "defLabel": "1546 Trent",
      "endLabel": "1563, Article 6",
      "summary": "Tobit, Judith, Wisdom, Sirach, Baruch and Maccabees belong to the Old Testament.",
      "witnesses": [
        {
          "date": "397",
          "who": "Council of Carthage",
          "work": "Canon list",
          "text": "Lists Tobit, Judith and two books of Maccabees among the canonical Scriptures."
        },
        {
          "date": "1442",
          "who": "Council of Florence",
          "work": "Cantate Domino",
          "text": "Repeats the same list."
        }
      ],
      "dropBy": "Luther's 1534 Bible moved them to an appendix. Article 6 (1563) has them read 'for example of life' but not to establish doctrine. The Bible Society stopped printing them in 1826; the Brethren do not read them at all.",
      "brethren": "Not held as Scripture.",
      "firstDrop": 1534,
      "firstDropLabel": "1534, Luther"
    },
    {
      "id": "anointing",
      "name": "Anointing of the sick",
      "lane": "dropped",
      "start": 416,
      "end": 1552,
      "startLabel": "James 5:14; 416, Innocent I",
      "endLabel": "1552, second Prayer Book",
      "firstDrop": 1520,
      "firstDropLabel": "1520, Luther",
      "summary": "The elders anoint the sick with oil in the name of the Lord (James 5:14).",
      "witnesses": [
        {
          "date": "416",
          "who": "Pope Innocent I",
          "work": "Letter to Decentius",
          "text": "Applies James 5:14 to the sick among the faithful, anointed with oil blessed by the bishop."
        }
      ],
      "dropBy": "Luther denied it was a sacrament (1520). The 1549 Prayer Book kept an anointing; the 1552 book removed it.",
      "brethren": "Not practised."
    },
    {
      "id": "marriage",
      "name": "Marriage as a sacrament",
      "lane": "dropped",
      "start": 401,
      "def": 1439,
      "end": 1563,
      "startLabel": "c. 401, Augustine",
      "defLabel": "1439 Florence",
      "endLabel": "1563, Article 25",
      "firstDrop": 1520,
      "firstDropLabel": "1520, Luther",
      "summary": "Christian marriage is a sacrament, a sign of Christ and the Church (Ephesians 5:32).",
      "witnesses": [
        {
          "date": "c. 401",
          "who": "Augustine",
          "work": "On the Good of Marriage",
          "quote": "on account of the sanctity of the Sacrament",
          "url": "https://www.newadvent.org/fathers/1309.htm"
        }
      ],
      "dropBy": "Luther denied it was a sacrament (1520). Article 25 (1563) counts it among the rites 'not to be counted for Sacraments of the Gospel'.",
      "brethren": "Not a sacrament."
    },
    {
      "id": "images",
      "name": "Images and relics",
      "lane": "dropped",
      "start": 156,
      "def": 787,
      "end": 1547,
      "startLabel": "c. 156, Martyrdom of Polycarp",
      "defLabel": "787 Nicaea II",
      "endLabel": "1547, Edward VI",
      "firstDrop": 1524,
      "firstDropLabel": "1524, Zurich",
      "summary": "The relics of the saints and holy images are honoured, the honour passing to the one they represent.",
      "witnesses": [
        {
          "date": "c. 156",
          "who": "Martyrdom of Polycarp",
          "work": "18",
          "quote": "we afterwards took up his bones, as being more precious than the most exquisite jewels, and more purified than gold",
          "url": "https://www.newadvent.org/fathers/0102.htm"
        },
        {
          "date": "787",
          "who": "Second Council of Nicaea",
          "work": "",
          "text": "Defines the veneration of holy images against the iconoclasts.",
          "url": "https://www.newadvent.org/fathers/3819.htm"
        }
      ],
      "dropBy": "Zurich cleared its churches of images in 1524. Edward VI's injunctions of 1547 ordered their removal in England.",
      "brethren": "Rejected."
    },
    {
      "id": "sola-scriptura",
      "name": "Sola scriptura",
      "lane": "added",
      "start": 1519,
      "def": 1646,
      "startLabel": "1519 Leipzig",
      "defLabel": "1577 Formula of Concord; 1646 Westminster",
      "summary": "Scripture alone as the sole rule of faith, judging councils and tradition.",
      "witnesses": [
        {
          "date": "1519",
          "who": "Martin Luther",
          "work": "Leipzig Disputation",
          "text": "Luther argues that councils can err.",
          "url": "https://en.wikipedia.org/wiki/Leipzig_Debate"
        },
        {
          "date": "1646",
          "who": "Westminster Confession",
          "work": "1.6",
          "quote": "unto which nothing at any time is to be added, whether by new revelations of the Spirit, or traditions of men."
        }
      ],
      "brethren": "Held.",
      "noBefore": "No writer before the sixteenth century makes Scripture the only rule over the Church's tradition and councils."
    },
    {
      "id": "sola-fide",
      "name": "Sola fide",
      "lane": "added",
      "start": 1520,
      "startLabel": "1520 Luther",
      "summary": "Justification by faith alone.",
      "witnesses": [
        {
          "date": "1520",
          "who": "Martin Luther",
          "work": "The Freedom of a Christian",
          "url": "https://en.wikipedia.org/wiki/On_the_Freedom_of_a_Christian",
          "text": "Sets out justification by faith alone."
        },
        {
          "date": "1522",
          "who": "Martin Luther",
          "work": "September Testament, Romans 3:28",
          "quote": "allein durch den Glauben (by faith alone)"
        }
      ],
      "brethren": "Held."
    },
    {
      "id": "security",
      "name": "Assurance and eternal security",
      "lane": "added",
      "start": 1536,
      "def": 1619,
      "startLabel": "1536 Calvin",
      "defLabel": "1619 Dort",
      "summary": "The believer can be certain that he will never fall away.",
      "witnesses": [
        {
          "date": "428",
          "who": "Augustine",
          "work": "On the Gift of Perseverance",
          "text": "Teaches perseverance as God's gift to the elect, but holds that no one can be sure he has it without special revelation. Shown for contrast."
        },
        {
          "date": "1536",
          "who": "John Calvin",
          "work": "Institutes of the Christian Religion",
          "text": "Teaches the believer's assurance of final perseverance."
        },
        {
          "date": "1619",
          "who": "Synod of Dort",
          "work": "Fifth Head of Doctrine",
          "text": "Defines the perseverance of the saints."
        }
      ],
      "brethren": "Held.",
      "darby": {
        "date": "1879",
        "who": "Andrew Miller",
        "work": "The Brethren",
        "quote": "hardly anyone ever expected to know in this world the certainty of salvation.",
        "url": "https://www.stempublishing.com/authors/miller/Brethren.html"
      }
    },
    {
      "id": "no-clergy",
      "name": "The Spirit presiding; no clergy",
      "lane": "added",
      "start": 1827,
      "startLabel": "1827 to 1829, Dublin",
      "summary": "No ordained ministry; any brother may speak as the Spirit leads.",
      "witnesses": [
        {
          "date": "1827 to 1829",
          "who": "Groves, Bellett, Cronin, Darby",
          "work": "Dublin",
          "text": "Breaking of bread without clergy."
        }
      ],
      "darby": {
        "date": "c. 1834, published later",
        "work": "The Notion of a Clergyman",
        "quote": "The Notion of a Clergyman, dispensationally the sin against the Holy Ghost.",
        "url": "https://www.stempublishing.com/authors/darby/ECCLESIA/01003E.html"
      },
      "brethren": "Held."
    },
    {
      "id": "ruin",
      "name": "The ruin of the Church",
      "lane": "added",
      "start": 1828,
      "startLabel": "1828; explicit by 1836",
      "summary": "The Church as a dispensation has failed and will not be restored.",
      "witnesses": [],
      "darby": {
        "date": "1836",
        "work": "The Apostasy of the Successive Dispensations (Christian Witness vol. 3)",
        "quote": "there is no instance of the restoration of a dispensation afforded us, though there might be partial revivals of it through faith.",
        "url": "https://www.stempublishing.com/authors/darby/ECCLESIA/01009E.html"
      },
      "darby2": {
        "date": "1843",
        "work": "Remarks on the State of the Church",
        "quote": "The fact that its ruin is an opportunity for marked faithfulness on the part of individuals, in nowise affects the truth established by these passages.",
        "url": "https://www.stempublishing.com/authors/darby/ECCLESIA/01014F.html"
      },
      "brethren": "Held. Assumed throughout the Brethren reading of Revelation 2 and 3."
    },
    {
      "id": "rapture",
      "name": "Pre-tribulation rapture",
      "lane": "added",
      "start": 1827,
      "def": 1840,
      "startLabel": "1827, by Darby's account; 1830 in print",
      "defLabel": "1840 Hopes of the Church of God",
      "summary": "The Church is caught up before the tribulation; Christ comes for His saints before He comes with them.",
      "witnesses": [
        {
          "date": "1831 to 1833",
          "who": "Powerscourt conferences",
          "work": "",
          "text": "Prophecy meetings at Powerscourt House where the scheme spread.",
          "url": "https://www.stempublishing.com/authors/darby/letters/51002E.html"
        },
        {
          "date": "1909",
          "who": "Scofield Reference Bible",
          "work": "",
          "text": "Popularises it in America."
        }
      ],
      "darby": {
        "date": "1830",
        "work": "Christian Herald, December 1830",
        "quote": "daily looking for the Lord, i.e., to be caught up to meet Him in the air in order to His judging of the nations.",
        "url": "https://www.stempublishing.com/authors/darby/PROPHET/02002E.html"
      },
      "darby2": {
        "date": "1879",
        "work": "Letters 2:344",
        "quote": "What set me free in 1827 is still the theme on which my soul dwells",
        "url": "https://www.stempublishing.com/authors/darby/letters/52344E.html"
      },
      "darby3": {
        "date": "1866",
        "work": "Dr Capadose and the Dutch Reformed Church",
        "quote": "what was a matter of principle forty years ago is now verifying before our eyes. The doctrines of the Church, of the rapture of the saints, are a relief",
        "url": "https://www.stempublishing.com/authors/darby/ECCLESIA/14014E.html"
      },
      "brethren": "Held."
    },
    {
      "id": "dispensations",
      "name": "Heavenly calling; Israel and the Church apart",
      "lane": "added",
      "start": 1836,
      "def": 1840,
      "startLabel": "1836",
      "defLabel": "1840 Geneva lectures",
      "summary": "History falls into dispensations, each ending in failure. Israel has earthly promises; the Church has a heavenly calling; the kingdom is postponed.",
      "witnesses": [],
      "darby": {
        "date": "1840",
        "work": "The Hopes of the Church of God, lecture 1",
        "quote": "they would better understand the nature of the earthly promises made to the Jews, and would learn to separate them from those which refer to us Gentiles",
        "url": "https://www.stempublishing.com/authors/darby/PROPHET/02011E.html"
      },
      "darby2": {
        "date": "1836",
        "work": "The Apostasy of the Successive Dispensations",
        "quote": "in every instance, there was total and immediate failure as regarded man",
        "url": "https://www.stempublishing.com/authors/darby/ECCLESIA/01009E.html"
      },
      "brethren": "Held.",
      "darby3": {
        "date": "1879",
        "who": "Andrew Miller",
        "work": "The Brethren",
        "quote": "To speak of the church as the body of Christ, of which He is the glorified Head in heaven, and of its being indwelt and governed by the Holy Ghost, were new truths in the ears of Christendom.",
        "url": "https://www.stempublishing.com/authors/miller/Brethren.html"
      }
    },
    {
      "id": "church-ages",
      "name": "Seven churches as seven ages",
      "lane": "added",
      "start": 1627,
      "def": 1839,
      "startLabel": "1627 Mede",
      "defLabel": "1839 Darby",
      "summary": "Revelation 2 and 3 as a consecutive history of the Church, with Thyatira as Rome continuing to the end. Victorinus and Tyconius read the seven as one universal Church, not as successive ages.",
      "witnesses": [
        {
          "date": "1627",
          "who": "Joseph Mede",
          "work": "Clavis Apocalyptica",
          "text": "First clean form of the successive-ages reading."
        }
      ],
      "darby": {
        "date": "1839",
        "work": "Notes on the Revelation",
        "quote": "that was given which, as I doubt not, gives a full consecutive history of the church till He comes.",
        "url": "https://www.stempublishing.com/authors/darby/PROPHET/02009E_A.html"
      },
      "darby2": {
        "date": "1852",
        "work": "Seven Lectures on the Prophetical Addresses to the Seven Churches",
        "quote": "The church as a whole has proved to be in a hopeless condition",
        "url": "https://www.stempublishing.com/authors/darby/PROPHET/05042E_A.html"
      },
      "brethren": "Held."
    },
    {
      "id": "bethesda",
      "name": "Separation from evil as the basis of unity",
      "lane": "added",
      "start": 1848,
      "startLabel": "26 August 1848, Bethesda Circular",
      "summary": "Unity rests on separation from evil, and one assembly's judgement binds every assembly. This is where Exclusive and Open Brethren part.",
      "witnesses": [
        {
          "date": "1848",
          "who": "Bethesda Circular",
          "work": "26 August 1848",
          "text": "Darby requires assemblies to refuse those received at Bethesda, Bristol.",
          "url": "https://en.wikipedia.org/wiki/Exclusive_Brethren"
        }
      ],
      "darby": {
        "date": "1840s",
        "work": "Separation from Evil, God's Principle of Unity",
        "quote": "Separation from Evil, God's Principle of Unity",
        "url": "https://www.stempublishing.com/authors/darby/ECCLESIA/01019E.html"
      },
      "brethren": "Held. The defining principle of the Exclusive Brethren."
    },
    {
      "id": "premil",
      "name": "A thousand-year reign (revived)",
      "lane": "added",
      "start": 155,
      "end": 426,
      "startLabel": "c. 155, Justin",
      "endLabel": "c. 426, Augustine",
      "revived": 1827,
      "summary": "An early opinion, held by Justin and Irenaeus, never defined, and set aside after Augustine. The Brethren revived it from the 1820s, joined to the secret rapture. The faint early segment shows the early witnesses; the solid bar shows the doctrine as this line holds it.",
      "witnesses": [
        {
          "date": "c. 155",
          "who": "Justin Martyr",
          "work": "Dialogue with Trypho 80",
          "quote": "I and others, who are right-minded Christians on all points, are assured that there will be a resurrection of the dead, and a thousand years in Jerusalem",
          "url": "https://www.newadvent.org/fathers/01286.htm"
        },
        {
          "date": "c. 155",
          "who": "Justin Martyr",
          "work": "Dialogue with Trypho 80",
          "quote": "many who belong to the pure and pious faith, and are true Christians, think otherwise.",
          "url": "https://www.newadvent.org/fathers/01286.htm"
        },
        {
          "date": "c. 426",
          "who": "Augustine",
          "work": "City of God 20.7",
          "quote": "the Church even now is the kingdom of Christ",
          "url": "https://www.newadvent.org/fathers/120120.htm"
        }
      ],
      "brethren": "Held, revived by the Brethren after a gap of some fourteen centuries. Early premillennialism had no secret rapture and no separate destiny for the Church.",
      "special": "revived"
    },
    {
      "id": "transubstantiation",
      "name": "Transubstantiation",
      "start": 350,
      "def": 1215,
      "startLabel": "c. 350, Cyril of Jerusalem",
      "defLabel": "1215 Lateran IV; 1551 Trent",
      "summary": "The whole substance of the bread and wine becomes the body and blood of Christ.",
      "witnesses": [
        {
          "date": "c. 350",
          "who": "Cyril of Jerusalem",
          "work": "Catechetical Lecture 22",
          "quote": "the seeming bread is not bread, though sensible to taste, but the Body of Christ",
          "url": "https://www.newadvent.org/fathers/310122.htm"
        },
        {
          "date": "1215",
          "who": "Fourth Lateran Council",
          "work": "Canon 1",
          "text": "First conciliar use of 'transubstantiated'.",
          "url": "https://www.papalencyclicals.net/councils/ecum12-2.htm"
        }
      ],
      "lane": "late",
      "brethren": "Not held. Shown so the same rule is applied to Rome's late definitions."
    },
    {
      "id": "purgatory",
      "name": "Purgatory",
      "start": 213,
      "def": 1439,
      "startLabel": "c. 213, Tertullian",
      "defLabel": "1439 Florence; 1563 Trent",
      "summary": "Those who die in grace but not fully purified are cleansed after death and helped by the prayers of the living.",
      "witnesses": [
        {
          "date": "c. 213",
          "who": "Tertullian",
          "work": "On Monogamy 10",
          "quote": "she prays for his soul, and requests refreshment for him meanwhile",
          "url": "https://www.newadvent.org/fathers/0406.htm"
        },
        {
          "date": "c. 421",
          "who": "Augustine",
          "work": "Enchiridion 69",
          "text": "It is not impossible that some believers may pass through a purgatorial fire.",
          "url": "https://www.newadvent.org/fathers/1302.htm"
        },
        {
          "date": "1439",
          "who": "Council of Florence",
          "work": "",
          "text": "Defines the cleansing of souls after death.",
          "url": "https://www.papalencyclicals.net/councils/ecum17.htm"
        }
      ],
      "lane": "late",
      "brethren": "Not held. Shown so the same rule is applied to Rome's late definitions."
    },
    {
      "id": "seven",
      "name": "Seven sacraments as a number",
      "start": 1150,
      "def": 1439,
      "startLabel": "c. 1150, Peter Lombard",
      "defLabel": "1439 Florence; 1547 Trent",
      "summary": "The sacraments are exactly seven. Each rite has early witnesses; the fixed number is medieval.",
      "witnesses": [
        {
          "date": "c. 1150",
          "who": "Peter Lombard",
          "work": "Sentences, Book 4",
          "text": "First standard list of seven."
        },
        {
          "date": "1439",
          "who": "Council of Florence",
          "work": "Decree for the Armenians",
          "text": "Lists the seven sacraments.",
          "url": "https://www.papalencyclicals.net/councils/ecum17.htm"
        }
      ],
      "lane": "late",
      "brethren": "Not held. Shown so the same rule is applied to Rome's late definitions."
    },
    {
      "id": "indulgences",
      "name": "Indulgences",
      "start": 250,
      "def": 1563,
      "startLabel": "c. 250, Cyprian",
      "defLabel": "1095 Clermont; 1563 Trent",
      "summary": "The Church remits temporal punishment due to forgiven sin from the treasury of Christ and the saints.",
      "witnesses": [
        {
          "date": "c. 250",
          "who": "Cyprian",
          "work": "Epistle 12",
          "text": "Penitents seek early reconciliation on the strength of certificates from the martyrs.",
          "url": "https://www.newadvent.org/fathers/050612.htm"
        },
        {
          "date": "1095",
          "who": "Council of Clermont",
          "work": "",
          "text": "Grants a plenary remission to crusaders."
        }
      ],
      "lane": "late",
      "brethren": "Not held. Shown so the same rule is applied to Rome's late definitions."
    },
    {
      "id": "papacy",
      "name": "Papal primacy and infallibility",
      "start": 180,
      "def": 1870,
      "startLabel": "c. 180, Irenaeus",
      "defLabel": "1870 Vatican I",
      "summary": "The Bishop of Rome holds universal jurisdiction and, defining faith or morals ex cathedra, cannot err.",
      "witnesses": [
        {
          "date": "c. 180",
          "who": "Irenaeus",
          "work": "Against Heresies 3.3.2",
          "quote": "it is a matter of necessity that every Church should agree with this Church, on account of its preeminent authority",
          "url": "https://www.newadvent.org/fathers/0103303.htm"
        },
        {
          "date": "1870",
          "who": "First Vatican Council",
          "work": "Pastor Aeternus",
          "quote": "such definitions of the Roman pontiff are of themselves, and not by the consent of the church, irreformable.",
          "url": "https://www.papalencyclicals.net/councils/ecum20.htm"
        }
      ],
      "lane": "late",
      "brethren": "Not held. Shown so the same rule is applied to Rome's late definitions."
    },
    {
      "id": "immaculate",
      "name": "Immaculate Conception",
      "start": 370,
      "def": 1854,
      "startLabel": "c. 370, Ephrem",
      "defLabel": "1854 Ineffabilis Deus",
      "summary": "Mary was preserved from original sin from the first moment of her conception.",
      "witnesses": [
        {
          "date": "c. 370",
          "who": "Ephrem the Syrian",
          "work": "Nisibene Hymns 27",
          "quote": "there is no blemish in you, nor any stains upon your Mother."
        },
        {
          "date": "1854",
          "who": "Pius IX",
          "work": "Ineffabilis Deus",
          "text": "Defines the doctrine.",
          "url": "https://www.papalencyclicals.net/pius09/p9ineff.htm"
        }
      ],
      "lane": "late",
      "brethren": "Not held. Shown so the same rule is applied to Rome's late definitions."
    },
    {
      "id": "assumption",
      "name": "Assumption of Mary",
      "start": 475,
      "def": 1950,
      "startLabel": "late 5th century, Transitus accounts",
      "defLabel": "1950 Munificentissimus Deus",
      "summary": "Mary, at the end of her earthly life, was taken body and soul into heaven.",
      "witnesses": [
        {
          "date": "late 5th century",
          "who": "Transitus Mariae",
          "work": "",
          "text": "Accounts of Mary's falling asleep and her taking up."
        },
        {
          "date": "c. 600",
          "who": "Emperor Maurice",
          "work": "",
          "text": "Fixes the feast of the Dormition on 15 August."
        },
        {
          "date": "1950",
          "who": "Pius XII",
          "work": "Munificentissimus Deus",
          "text": "Defines the doctrine.",
          "url": "https://www.vatican.va/content/pius-xii/en/apost_constitutions/documents/hf_p-xii_apc_19501101_munificentissimus-deus.html"
        }
      ],
      "lane": "late",
      "brethren": "Not held. Shown so the same rule is applied to Rome's late definitions."
    }
  ],
  "traditions": [
    "Catholic",
    "Lutheran",
    "Anglican",
    "Reformed",
    "Exclusive Brethren"
  ],
  "traditionsShort": [
    "Cath.",
    "Luth.",
    "Angl.",
    "Ref.",
    "Excl."
  ],
  "compare": {
    "lords-day": [
      "Y",
      "P",
      "P",
      "P",
      "Y",
      {
        "1": "Weekly communion intended; practice varied.",
        "2": "Sunday Communion appointed; often monthly or less in practice.",
        "3": "Calvin wanted weekly; Geneva kept it quarterly."
      }
    ],
    "trinity": [
      "Y",
      "Y",
      "Y",
      "Y",
      "Y"
    ],
    "deity": [
      "Y",
      "Y",
      "Y",
      "Y",
      "Y"
    ],
    "natures": [
      "Y",
      "Y",
      "Y",
      "Y",
      "Y"
    ],
    "canon-nt": [
      "Y",
      "Y",
      "Y",
      "Y",
      "Y",
      {
        "1": "Luther questioned Hebrews, James, Jude and Revelation but kept them in his Bible."
      }
    ],
    "household-baptism": [
      "Y",
      "Y",
      "Y",
      "Y",
      "P",
      {
        "4": "Households baptised, but baptism is denied to give new life."
      }
    ],
    "creeds": [
      "Y",
      "Y",
      "Y",
      "Y",
      "N",
      {
        "3": "Reformed churches use the creeds and add their own confessions.",
        "4": "Content held; creeds not said and given no authority."
      }
    ],
    "sacrifice": [
      "Y",
      "N",
      "N",
      "N",
      "N",
      {
        "2": "Article 31 rejects the sacrifices of Masses."
      }
    ],
    "real-presence": [
      "Y",
      "Y",
      "P",
      "P",
      "N",
      {
        "1": "Christ's body and blood truly present (Augsburg Confession, art. 10).",
        "2": "Article 28: given and received 'after an heavenly and spiritual manner'.",
        "3": "Calvin: a real but spiritual feeding on Christ."
      }
    ],
    "regeneration": [
      "Y",
      "Y",
      "Y",
      "P",
      "N",
      {
        "2": "Book of Common Prayer: 'this child is regenerate'.",
        "3": "Grace conferred to the elect, not tied to the moment of baptism (Westminster 28.6)."
      }
    ],
    "confession": [
      "Y",
      "Y",
      "P",
      "N",
      "N",
      {
        "1": "Private absolution retained (Augsburg Confession, art. 11).",
        "2": "Absolution in the Visitation of the Sick; private confession optional."
      }
    ],
    "dead": [
      "Y",
      "N",
      "N",
      "N",
      "N"
    ],
    "saints": [
      "Y",
      "P",
      "N",
      "N",
      "N",
      {
        "1": "Saints pray for the Church in general, but are not to be invoked (Apology, art. 21).",
        "2": "Article 22 rejects invocation of saints."
      }
    ],
    "ever-virgin": [
      "Y",
      "P",
      "P",
      "P",
      "N",
      {
        "1": "Luther held it; later Lutherans let it go.",
        "2": "Held by many Anglican divines; never required.",
        "3": "Zwingli and Calvin did not deny it; later Reformed let it go."
      }
    ],
    "deutero": [
      "Y",
      "P",
      "P",
      "N",
      "N",
      {
        "1": "Printed in an appendix as useful to read, not as Scripture.",
        "2": "Article 6: read 'for example of life', not to establish doctrine."
      }
    ],
    "succession": [
      "Y",
      "P",
      "Y",
      "N",
      "N",
      {
        "1": "Kept in Sweden and Finland; not elsewhere."
      }
    ],
    "ministry": [
      "Y",
      "Y",
      "Y",
      "Y",
      "N"
    ],
    "visible-church": [
      "Y",
      "Y",
      "Y",
      "Y",
      "N",
      {
        "1": "One holy Church to continue forever (Augsburg Confession, art. 7).",
        "3": "Westminster 25.2: the visible catholic Church."
      }
    ],
    "sola-scriptura": [
      "N",
      "Y",
      "Y",
      "Y",
      "Y"
    ],
    "sola-fide": [
      "N",
      "Y",
      "Y",
      "Y",
      "Y",
      {
        "2": "Article 11."
      }
    ],
    "security": [
      "N",
      "N",
      "P",
      "Y",
      "Y",
      {
        "1": "The Formula of Concord teaches that the regenerate can fall away.",
        "2": "Article 17 teaches predestination; Anglicans divided on assurance."
      }
    ],
    "church-ages": [
      "N",
      "N",
      "N",
      "P",
      "Y",
      {
        "3": "Some Puritan commentators (Brightman, Mede); in no confession."
      }
    ],
    "no-clergy": [
      "N",
      "N",
      "N",
      "N",
      "Y"
    ],
    "ruin": [
      "N",
      "N",
      "N",
      "N",
      "Y"
    ],
    "rapture": [
      "N",
      "N",
      "N",
      "N",
      "Y"
    ],
    "dispensations": [
      "N",
      "N",
      "N",
      "N",
      "Y"
    ],
    "bethesda": [
      "N",
      "N",
      "N",
      "N",
      "Y"
    ],
    "premil": [
      "N",
      "N",
      "N",
      "P",
      "Y",
      {
        "1": "Augsburg Confession, art. 17, condemns it.",
        "2": "The 1553 Articles condemned millenarians.",
        "3": "Held by some Puritans; in no confession."
      }
    ],
    "virgin-birth": [
      "Y",
      "Y",
      "Y",
      "Y",
      "Y"
    ],
    "creed-rest": [
      "Y",
      "Y",
      "Y",
      "Y",
      "P",
      {
        "4": "Christ's one return divided into two comings."
      }
    ],
    "theotokos": [
      "Y",
      "Y",
      "Y",
      "P",
      "N",
      {
        "3": "Calvin avoided the title as open to misuse.",
        "4": "Darby: 'I do not accept the title even of the Mother of God.'"
      }
    ],
    "confirmation": [
      "Y",
      "P",
      "P",
      "N",
      "N",
      {
        "1": "Kept as a rite, not a sacrament.",
        "2": "Kept as a rite (Order of Confirmation); not a sacrament (Article 25)."
      }
    ],
    "anointing": [
      "Y",
      "N",
      "N",
      "N",
      "N",
      {
        "2": "In the 1549 Prayer Book; removed in 1552."
      }
    ],
    "marriage": [
      "Y",
      "N",
      "N",
      "N",
      "N",
      {
        "2": "Article 25: not to be counted a sacrament of the Gospel."
      }
    ],
    "images": [
      "Y",
      "P",
      "N",
      "N",
      "N",
      {
        "1": "Images kept in churches as reminders; not venerated."
      }
    ],
    "transubstantiation": [
      "Y",
      "N",
      "N",
      "N",
      "N",
      {
        "1": "Real Presence held; transubstantiation rejected.",
        "2": "Article 28 rejects it."
      }
    ],
    "purgatory": [
      "Y",
      "N",
      "N",
      "N",
      "N",
      {
        "2": "Article 22 rejects it."
      }
    ],
    "seven": [
      "Y",
      "N",
      "N",
      "N",
      "N",
      {
        "1": "Two sacraments, sometimes three.",
        "2": "Article 25: two sacraments of the Gospel."
      }
    ],
    "indulgences": [
      "Y",
      "N",
      "N",
      "N",
      "N"
    ],
    "papacy": [
      "Y",
      "N",
      "N",
      "N",
      "N"
    ],
    "immaculate": [
      "Y",
      "N",
      "N",
      "N",
      "N"
    ],
    "assumption": [
      "Y",
      "N",
      "N",
      "N",
      "N"
    ]
  },
  "intro": [
    "Every doctrine here has a date. Some go back to men who knew the apostles. Some begin in 1519. Some begin in Dublin in 1827.",
    "The Brethren hold the Trinity, the deity of Christ and the New Testament. They received all three through the Church that defined them at Nicaea, Constantinople and Carthage. In the same centuries the same Church taught bishops, baptismal regeneration and the Real Presence. The Brethren hold none of those.",
    "If the Church was in ruins, when did the ruin begin? And why trust its councils for your Bible but not for your baptism?"
  ],
  "tour": [
    {
      "title": "The first centuries",
      "year": 200,
      "range": "all",
      "text": "By AD 200 the Church confesses Christ as God, baptises infants for new birth, calls the Eucharist His flesh, offers it as a sacrifice and is governed by bishops in succession from the apostles."
    },
    {
      "title": "The councils",
      "range": "all",
      "hl": "lane:kept",
      "text": "Nicaea, Constantinople, Carthage and Chalcedon define the Trinity, the two natures of Christ and the canon of the New Testament. The Brethren hold every one of these definitions."
    },
    {
      "title": "The Reformation in England",
      "range": "1500",
      "hl": "dropped<1700,added<1700",
      "text": "Between 1547 and 1563 the Church of England drops the sacrifice of the Mass, prayer for the dead, the invocation of saints, anointing and images, and adopts Scripture alone and faith alone. It keeps bishops, confirmation, absolution and baptismal regeneration. The diamonds mark where Zwingli and Luther had dropped the same doctrines first."
    },
    {
      "title": "Dublin, 1827",
      "range": "1800",
      "hl": "dropped>=1827",
      "text": "Darby, a priest of the Church of Ireland, gives up what the Church of England had kept: bishops, an ordained ministry, confirmation, absolution, baptismal regeneration, the title Mother of God and a visible Church."
    },
    {
      "title": "Twenty-one years",
      "range": "1800",
      "hl": "added>=1800",
      "text": "Between 1827 and 1848 the Brethren add the ruin of the Church, the secret rapture, dispensations, a revived millennium and separation from evil as the ground of unity. The faint segment on the millennium row is the only early witness among them."
    },
    {
      "title": "The question",
      "range": "all",
      "hl": "lane:kept,lane:form",
      "text": "The Bible the Brethren read and the Trinity they confess both came through the councils of the fourth and fifth centuries. If those councils could be trusted with the canon and the creed, why not with baptism, the Eucharist and the bishops who sat in them?"
    }
  ]
};
