// Doctrine data for the timeline. Years are AD. Edit freely; index.html renders whatever is here.
// start = first clear witness; def = formal definition; end = year dropped in this line;
// ante = antecedent (hatched); firstDrop = first rejection since 1517 (diamond); dissent = earlier dissent; revived = year taken up again.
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
      "desc": "Held from the early centuries; dropped in this line, which runs through the Church of England. A diamond marks the first rejection since 1517, often Zwingli; earlier dissent is noted in each panel. The dashed line shows it still held by the Catholic Church."
    },
    "added": {
      "label": "Added",
      "short": "Added",
      "desc": "No explicit witness before the solid or light bar. A hatched segment marks an antecedent. Andrew Miller, The Brethren (1879): \"From the end of the first, down to the beginning of the nineteenth century, no theological writer seems to have brought these precious truths before the church.\""
    },
    "late": {
      "label": "Defined late (Catholic)",
      "short": "Defined late",
      "desc": "Not this line. Catholic doctrines shown by the same rule as every other row: hatched for an antecedent, light from the first explicit witness, solid from the definition."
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
      "detail": "The Church in England from the British Christians of the 3rd century and Augustine of Canterbury (597), in communion with Rome until 1534."
    },
    {
      "from": 1534,
      "to": 1827,
      "label": "Church of England and Ireland",
      "detail": "Breach with Rome 1534; restored to Rome under Mary I, 1553 to 1558; Elizabethan settlement 1559 and the Thirty-Nine Articles 1563 (1571). Darby ordained deacon 1825, priest 1826, Church of Ireland."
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
      "id": "two-wills",
      "name": "Two wills in Christ",
      "lane": "kept",
      "start": 449,
      "def": 681,
      "startLabel": "449, Leo's Tome",
      "defLabel": "681 Constantinople III",
      "summary": "Christ has a divine and a human will, the human freely subject to the divine.",
      "witnesses": [
        {
          "date": "449",
          "who": "Pope Leo I",
          "work": "Tome (Letter 28)",
          "quote": "each form does what is proper to it with the co-operation of the other",
          "url": "https://www.newadvent.org/fathers/3604028.htm"
        },
        {
          "date": "681",
          "who": "Third Council of Constantinople",
          "work": "",
          "quote": "we confess two natures and two natural wills, and two natural operations in our one Lord Jesus Christ",
          "url": "https://www.newadvent.org/fathers/3813.htm"
        }
      ],
      "brethren": "Held."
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
      "endLabel": "1827 to 1834, meaning changed",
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
      "endLabel": "1827 to 1834, Darby",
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
      "name": "Christ's body and blood present in the elements",
      "lane": "dropped",
      "start": 107,
      "def": 1215,
      "end": 1552,
      "startLabel": "c. 107, Ignatius",
      "defLabel": "1215 Lateran IV",
      "endLabel": "1552, second Prayer Book",
      "summary": "The bread and wine are, or truly convey, the body and blood of Christ. Darby holds that Christ is present at the Supper by the Spirit, but not in the elements.",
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
      "dropBy": "First rejected since 1517 by Zwingli, 1525. Luther kept it (Marburg, 1529). The Church of England moved to a spiritual presence in Cranmer's 1552 Prayer Book and Article 28 (1563). The Brethren hold a memorial view, with Christ present by the Spirit but not in the elements.",
      "darby": {
        "date": "undated",
        "work": "In reply to some questions on the Lord's Supper",
        "quote": "This institution presents to us the death of Christ, a dead Christ, His body broken and His blood shed; but there exists no dead Christ.",
        "url": "https://www.stempublishing.com/authors/darby/ECCLESIA/20020E.html"
      },
      "brethren": "A memorial of Christ's death, with the Lord present among those gathered by the Spirit; no presence in the bread and wine.",
      "firstDrop": 1525,
      "firstDropLabel": "1525, Zwingli",
      "dissent": "Berengar of Tours denied a change in the elements (c. 1050) and recanted; Wycliffe rejected transubstantiation (c. 1380).",
      "darby2": {
        "date": "undated",
        "work": "In reply to some questions on the Lord's Supper",
        "quote": "the Lord is really present with us in it, by the Spirit, according to the intention of the institution; and this is very precious.",
        "url": "https://www.stempublishing.com/authors/darby/ECCLESIA/20020E.html"
      }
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
      "firstDropLabel": "1520, Luther",
      "dissent": "Peter of Bruys (c. 1120) and later Wycliffe attacked the Mass."
    },
    {
      "id": "regeneration",
      "name": "Baptismal regeneration",
      "lane": "dropped",
      "start": 155,
      "end": 1827,
      "startLabel": "c. 155, Justin",
      "endLabel": "1827 to 1834, Darby",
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
      "dropBy": "First rejected since 1517 by Zwingli and the Anabaptists in the 1520s. Luther kept it. So did the Church of England: the Prayer Book says 'this child is regenerate'. Darby dropped it.",
      "darby": {
        "date": "undated letter",
        "work": "Baptism: not the communication of life",
        "quote": "Baptism is not communication of life.",
        "url": "https://www.stempublishing.com/authors/darby/ECCLESIA/20018E.html"
      },
      "brethren": "Rejected.",
      "firstDrop": 1525,
      "firstDropLabel": "1520s, Zwingli and the Anabaptists",
      "dissent": "Peter of Bruys (c. 1120) rejected infant baptism."
    },
    {
      "id": "succession",
      "name": "Bishops and apostolic succession",
      "lane": "dropped",
      "start": 96,
      "end": 1827,
      "startLabel": "c. 96, Clement of Rome",
      "endLabel": "1827 to 1834, Darby",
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
      "dropBy": "First rejected since 1517 by the Reformed churches in the 1520s. The Church of England kept bishops in succession. Darby, a priest of the Church of Ireland, left that ministry from 1827.",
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
      "endLabel": "1827 to 1834, Darby",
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
      "name": "The visible Church continuing in history",
      "lane": "dropped",
      "start": 107,
      "def": 381,
      "end": 1828,
      "startLabel": "c. 107, Ignatius",
      "defLabel": "381 Creed",
      "endLabel": "1827 to 1834, Darby",
      "summary": "The Church is one visible body, continuing in history. Darby holds that the Church's spiritual unity remains, but that its outward, visible form has failed and will not be restored.",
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
      "brethren": "The spiritual unity of believers remains; the visible Church as a continuing body is in ruins."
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
      "endLabel": "1827 to 1834, Darby",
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
      "dropBy": "First rejected since 1517 by Zwingli and the Reformed churches. The Lutherans kept private absolution, and the Church of England kept a form of absolution in the Visitation of the Sick. Darby dropped it.",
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
      "firstDropLabel": "1523, Zwingli",
      "dissent": "Peter of Bruys and the Waldensians (12th century) rejected prayers for the dead."
    },
    {
      "id": "saints",
      "name": "Invocation of the saints",
      "lane": "dropped",
      "start": 260,
      "end": 1549,
      "startLabel": "c. 260, Roman graffiti asking Peter and Paul for prayer",
      "endLabel": "1549, first Prayer Book",
      "summary": "Christians ask the saints in heaven to pray for them. That the saints pray for the Church (Origen) is the antecedent; asking them to is the doctrine.",
      "witnesses": [
        {
          "date": "c. 233",
          "who": "Origen",
          "work": "On Prayer 11",
          "text": "Teaches that the saints who have died pray alongside those still on earth (the antecedent)."
        },
        {
          "date": "c. 260",
          "who": "Graffiti under San Sebastiano, Rome",
          "work": "",
          "text": "Pilgrims scratch requests such as 'Peter and Paul, pray for Victor'."
        }
      ],
      "dropBy": "First rejected since 1517 by Zwingli (1523). The 1549 Prayer Book dropped the invocation of saints; Article 22 (1563) calls it 'a fond thing, vainly invented'.",
      "brethren": "Rejected.",
      "firstDrop": 1523,
      "firstDropLabel": "1523, Zwingli",
      "dissent": "Vigilantius (c. 406) opposed the cult of the martyrs; Jerome answered him.",
      "ante": 233,
      "anteLabel": "c. 233, Origen: the saints pray for us"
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
        },
        {
          "date": "c. 383",
          "who": "Jerome",
          "work": "Against Helvidius",
          "text": "Defends Mary's perpetual virginity against Helvidius.",
          "url": "https://www.newadvent.org/fathers/3007.htm"
        }
      ],
      "dropBy": "No single date. Luther and Zwingli affirmed it; later Protestantism let it go. The bar ends at 1800 to mark a gradual loss.",
      "brethren": "Not held.",
      "approx": true,
      "dissent": "Helvidius denied it about 383; Jerome answered him in Against Helvidius."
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
      "endLabel": "1827 to 1834, Darby",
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
        "work": "On Acts 20:28 (Miscellaneous writings)",
        "quote": "I do not accept the title even of the Mother of God... He who was God had a mother, and He who was God shed His blood; but I do not think Scripture speaks of God's shedding His blood.",
        "url": "https://www.stempublishing.com/authors/darby/MISCELLA/34004E.html"
      },
      "dropBy": "Kept by Luther and by the Church of England, which received Ephesus with the first four councils. Darby refused the title.",
      "brethren": "The title is refused. Darby affirms that the one Mary bore is God; he objects to the title, not to Christ's deity.",
      "dissent": "Nestorius objected to the title in 428; Ephesus (431) answered him."
    },
    {
      "id": "confirmation",
      "name": "Confirmation",
      "lane": "dropped",
      "start": 200,
      "end": 1827,
      "startLabel": "c. 200, Tertullian",
      "endLabel": "1827 to 1834, Darby",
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
        },
        {
          "date": "367",
          "who": "Athanasius",
          "work": "Festal Letter 39",
          "text": "Lists Wisdom, Sirach, Esther, Judith and Tobit as books to be read, not as canonical.",
          "url": "https://www.newadvent.org/fathers/2806039.htm"
        }
      ],
      "dropBy": "Luther's 1534 Bible moved them to an appendix. Article 6 (1563) has them read 'for example of life' but not to establish doctrine. The Bible Society stopped printing them in 1826; the Brethren do not read them at all.",
      "brethren": "Not held as Scripture.",
      "firstDrop": 1534,
      "firstDropLabel": "1534, Luther",
      "dissent": "Athanasius (367) and Jerome (c. 400) set these books apart from the canon, though they were read in the churches."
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
      "name": "Veneration of images",
      "lane": "dropped",
      "start": 375,
      "def": 787,
      "end": 1547,
      "startLabel": "c. 375, Basil",
      "defLabel": "787 Nicaea II",
      "endLabel": "1547, Edward VI",
      "firstDrop": 1524,
      "firstDropLabel": "1524, Zurich",
      "summary": "Holy images are honoured, the honour passing to the one they represent.",
      "witnesses": [
        {
          "date": "c. 375",
          "who": "Basil the Great",
          "work": "On the Holy Spirit 18",
          "quote": "the honour paid to the image passes on to the prototype.",
          "url": "https://www.newadvent.org/fathers/3203.htm"
        },
        {
          "date": "787",
          "who": "Second Council of Nicaea",
          "work": "",
          "text": "Defines the veneration of holy images.",
          "url": "https://www.newadvent.org/fathers/3819.htm"
        }
      ],
      "dropBy": "First rejected since 1517 in Zurich (1524). Edward VI's injunctions of 1547 ordered images removed in England.",
      "brethren": "Rejected.",
      "ante": 240,
      "anteLabel": "c. 240, Dura-Europos church paintings",
      "dissent": "The iconoclast Council of Hieria (754) condemned images; Nicaea II (787) reversed it."
    },
    {
      "id": "relics",
      "name": "Veneration of relics",
      "lane": "dropped",
      "start": 156,
      "def": 787,
      "end": 1538,
      "startLabel": "c. 156, Martyrdom of Polycarp",
      "defLabel": "787 Nicaea II",
      "endLabel": "1538, Cromwell's injunctions",
      "firstDrop": 1523,
      "firstDropLabel": "1520s, the Reformers",
      "summary": "The bodies and belongings of the saints are honoured.",
      "witnesses": [
        {
          "date": "c. 156",
          "who": "Martyrdom of Polycarp",
          "work": "18",
          "quote": "we afterwards took up his bones, as being more precious than the most exquisite jewels, and more purified than gold",
          "url": "https://www.newadvent.org/fathers/0102.htm"
        }
      ],
      "dissent": "Vigilantius (c. 406) opposed the veneration of relics; Jerome answered him in Against Vigilantius.",
      "dropBy": "Rejected by the Reformers in the 1520s. Cromwell's injunctions of 1538 ordered shrines and relics removed in England.",
      "brethren": "Rejected."
    },
    {
      "id": "sola-scriptura",
      "name": "Sola scriptura",
      "lane": "added",
      "start": 1519,
      "def": 1563,
      "startLabel": "1519 Leipzig",
      "defLabel": "1563 Article 6; 1646 Westminster",
      "summary": "Scripture alone as the rule of faith, judging the Church's tradition and councils. Wycliffe placed Scripture above the Church's determinations in the 1370s; Luther made it the Reformation principle.",
      "witnesses": [
        {
          "date": "1378",
          "who": "John Wycliffe",
          "work": "On the Truth of Holy Scripture",
          "text": "Argues for the supreme authority of Scripture over the Church's determinations (the antecedent).",
          "url": "https://plato.stanford.edu/entries/wyclif/"
        },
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
      "ante": 1378,
      "anteLabel": "1378, Wycliffe"
    },
    {
      "id": "sola-fide",
      "name": "Sola fide",
      "lane": "added",
      "start": 1520,
      "startLabel": "1520 Luther",
      "summary": "Justification by faith alone, in the Reformation sense: forensic, apart from works. Clement and others speak of justification by faith; the Reformation doctrine is Luther's.",
      "witnesses": [
        {
          "date": "c. 96",
          "who": "Clement of Rome",
          "work": "1 Clement 32",
          "quote": "are not justified by ourselves, nor by our own wisdom, or understanding, or godliness, or works... but by that faith",
          "url": "https://www.newadvent.org/fathers/1010.htm"
        },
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
      "brethren": "Held.",
      "ante": 96,
      "anteLabel": "c. 96, Clement of Rome"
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
      },
      "ante": 428,
      "anteLabel": "428, Augustine on perseverance"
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
          "date": "c. 1650",
          "who": "The Quakers",
          "work": "",
          "text": "Abandon a separate ordained ministry, on different grounds (the antecedent)."
        },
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
      "brethren": "Held.",
      "ante": 1650,
      "anteLabel": "c. 1650, the Quakers"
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
      "summary": "The Church is caught up before the tribulation; Christ comes for His saints before He comes with them. Darby's 1830 words show an expected catching up; the fully stated pre-tribulation scheme is in his Geneva lectures of 1840.",
      "witnesses": [
        {
          "date": "1788",
          "who": "Morgan Edwards",
          "work": "Two Academical Exercises",
          "text": "Describes the saints caught up some three and a half years before Christ's appearing (the antecedent)."
        },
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
      "brethren": "Held.",
      "ante": 1788,
      "anteLabel": "1788, Morgan Edwards"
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
      "witnesses": [
        {
          "date": "1742",
          "who": "Isaac Watts",
          "work": "The Harmony of all the Religions which God ever Prescribed",
          "text": "Divides sacred history into dispensations (the antecedent)."
        }
      ],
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
      },
      "ante": 1742,
      "anteLabel": "1742, Isaac Watts"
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
          "date": "1609",
          "who": "Thomas Brightman",
          "work": "Apocalypsis Apocalypseos",
          "text": "Moves towards reading the seven churches as periods of church history (the antecedent)."
        },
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
      "brethren": "Held.",
      "ante": 1609,
      "anteLabel": "1609, Brightman"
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
      "revived": 1627,
      "summary": "An early opinion, held by Justin and Irenaeus, never defined, and set aside after Augustine. Mede and Alsted revived it in 1627, Mede within the Church of England. The Brethren hold it within Darby's dispensational scheme.",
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
        },
        {
          "date": "1627",
          "who": "Joseph Mede and Johann Heinrich Alsted",
          "work": "Clavis Apocalyptica; Diatribe de mille annis",
          "text": "Revive premillennialism in Protestant theology."
        }
      ],
      "brethren": "Held, joined to the secret rapture and the separation of Israel and the Church.",
      "special": "revived",
      "revivedLabel": "1627, Mede and Alsted"
    },
    {
      "id": "transubstantiation",
      "name": "Transubstantiation",
      "start": 1079,
      "def": 1215,
      "startLabel": "1079, Berengar's oath",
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
          "date": "1079",
          "who": "Roman synod",
          "work": "Oath imposed on Berengar",
          "text": "Requires him to confess the bread and wine 'substantially changed' into Christ's body and blood."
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
      "brethren": "Not held. Shown so the same rule is applied to Rome's late definitions.",
      "ante": 350,
      "anteLabel": "c. 350, Cyril of Jerusalem"
    },
    {
      "id": "purgatory",
      "name": "Purgatory",
      "start": 593,
      "def": 1274,
      "startLabel": "593, Gregory the Great",
      "defLabel": "1274 Lyons II; 1439 Florence; 1563 Trent",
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
          "date": "593",
          "who": "Gregory the Great",
          "work": "Dialogues 4",
          "text": "Teaches a purifying fire before the judgement for lesser faults."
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
      "brethren": "Not held. Shown so the same rule is applied to Rome's late definitions.",
      "ante": 213,
      "anteLabel": "c. 213, Tertullian"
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
      "start": 1095,
      "def": 1563,
      "startLabel": "1095, Clermont",
      "defLabel": "1343 Unigenitus; 1563 Trent",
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
      "brethren": "Not held. Shown so the same rule is applied to Rome's late definitions.",
      "ante": 250,
      "anteLabel": "c. 250, Cyprian"
    },
    {
      "id": "primacy",
      "name": "Roman primacy and universal jurisdiction",
      "start": 180,
      "def": 1870,
      "startLabel": "c. 180, Irenaeus",
      "defLabel": "1439 Florence; 1870 Vatican I",
      "summary": "The Bishop of Rome holds the first place among bishops and full jurisdiction over the whole Church.",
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
          "text": "Defines universal jurisdiction.",
          "url": "https://www.papalencyclicals.net/councils/ecum20.htm"
        }
      ],
      "lane": "late",
      "brethren": "Not held. Shown so the same rule is applied to Rome's late definitions.",
      "ante": 96,
      "anteLabel": "c. 96, Clement of Rome writes to Corinth"
    },
    {
      "id": "immaculate",
      "name": "Immaculate Conception",
      "start": 1120,
      "def": 1854,
      "startLabel": "c. 1120, Eadmer",
      "defLabel": "1854 Ineffabilis Deus",
      "summary": "Mary was preserved from original sin from the first moment of her conception. Ephrem speaks of her purity; Eadmer is the first to defend her conception explicitly; Bernard and Aquinas had reservations; Scotus answered them.",
      "witnesses": [
        {
          "date": "c. 370",
          "who": "Ephrem the Syrian",
          "work": "Nisibene Hymns 27",
          "quote": "there is no blemish in you, nor any stains upon your Mother."
        },
        {
          "date": "c. 1120",
          "who": "Eadmer of Canterbury",
          "work": "Treatise on the Conception of Mary",
          "text": "First explicit defence of the doctrine."
        },
        {
          "date": "c. 1300",
          "who": "John Duns Scotus",
          "work": "",
          "text": "Answers the objection with 'preservative redemption'."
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
      "brethren": "Not held. Shown so the same rule is applied to Rome's late definitions.",
      "ante": 370,
      "anteLabel": "c. 370, Ephrem on Mary's purity"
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
    },
    {
      "id": "infallibility",
      "name": "Papal infallibility",
      "lane": "late",
      "ante": 519,
      "anteLabel": "519, Formula of Hormisdas",
      "start": 1280,
      "startLabel": "c. 1280, Peter Olivi",
      "def": 1870,
      "defLabel": "1870 Vatican I",
      "summary": "When the pope defines a doctrine of faith or morals ex cathedra, he cannot err.",
      "witnesses": [
        {
          "date": "519",
          "who": "Formula of Hormisdas",
          "work": "",
          "text": "Affirms that in the Apostolic See the Catholic religion has always been kept unblemished (the antecedent)."
        },
        {
          "date": "c. 1280",
          "who": "Peter Olivi",
          "work": "",
          "text": "The first explicit argument for papal infallibility."
        },
        {
          "date": "1870",
          "who": "First Vatican Council",
          "work": "Pastor Aeternus",
          "quote": "such definitions of the Roman pontiff are of themselves, and not by the consent of the church, irreformable.",
          "url": "https://www.papalencyclicals.net/councils/ecum20.htm"
        }
      ],
      "brethren": "Not held. Shown so the same rule is applied to Rome's late definitions."
    }
  ],
  "traditions": [
    "Catholic",
    "Orthodox",
    "Lutheran",
    "Anglican",
    "Reformed",
    "Exclusive Brethren"
  ],
  "traditionsShort": [
    "Cath.",
    "Orth.",
    "Luth.",
    "Angl.",
    "Ref.",
    "Excl."
  ],
  "compare": {
    "lords-day": [
      "Y",
      "Y",
      "P",
      "P",
      "P",
      "Y",
      {
        "2": "Weekly communion intended; practice varied.",
        "3": "Sunday Communion appointed; often monthly or less in practice.",
        "4": "Calvin wanted weekly; Geneva kept it quarterly."
      }
    ],
    "trinity": [
      "Y",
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
      "Y",
      "Y"
    ],
    "natures": [
      "Y",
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
      "Y",
      {
        "2": "Luther questioned Hebrews, James, Jude and Revelation but kept them in his Bible."
      }
    ],
    "household-baptism": [
      "Y",
      "Y",
      "Y",
      "Y",
      "Y",
      "P",
      {
        "5": "Households baptised, but baptism is denied to give new life."
      }
    ],
    "creeds": [
      "Y",
      "Y",
      "Y",
      "Y",
      "Y",
      "N",
      {
        "4": "Reformed churches use the creeds and add their own confessions.",
        "5": "Content held; creeds not said and given no authority."
      }
    ],
    "sacrifice": [
      "Y",
      "Y",
      "N",
      "N",
      "N",
      "N",
      {
        "3": "Article 31 rejects the sacrifices of Masses."
      }
    ],
    "real-presence": [
      "Y",
      "Y",
      "Y",
      "P",
      "P",
      "N",
      {
        "2": "Christ's body and blood truly present (Augsburg Confession, art. 10).",
        "3": "Article 28: given and received 'after an heavenly and spiritual manner'.",
        "4": "Calvin: a real but spiritual feeding on Christ.",
        "5": "Christ present at the Supper by the Spirit, not in the elements."
      }
    ],
    "regeneration": [
      "Y",
      "Y",
      "Y",
      "Y",
      "P",
      "N",
      {
        "3": "Book of Common Prayer: 'this child is regenerate'.",
        "4": "Grace conferred to the elect, not tied to the moment of baptism (Westminster 28.6)."
      }
    ],
    "confession": [
      "Y",
      "Y",
      "Y",
      "P",
      "N",
      "N",
      {
        "2": "Private absolution retained (Augsburg Confession, art. 11).",
        "3": "Absolution in the Visitation of the Sick; private confession optional."
      }
    ],
    "dead": [
      "Y",
      "Y",
      "N",
      "N",
      "N",
      "N",
      {
        "1": "Prayer for the dead held; purgatory as defined in the West rejected."
      }
    ],
    "saints": [
      "Y",
      "Y",
      "P",
      "N",
      "N",
      "N",
      {
        "2": "The saints pray for the Church, but are not to be invoked (Apology, art. 21).",
        "3": "Article 22 rejects invocation of saints."
      }
    ],
    "ever-virgin": [
      "Y",
      "Y",
      "P",
      "P",
      "P",
      "N",
      {
        "2": "Luther held it; later Lutherans let it go.",
        "3": "Held by many Anglican divines; never required.",
        "4": "Zwingli and Calvin did not deny it; later Reformed let it go."
      }
    ],
    "deutero": [
      "Y",
      "Y",
      "P",
      "P",
      "N",
      "N",
      {
        "1": "Received, with some further books, as read in the churches.",
        "2": "Printed in an appendix as useful to read, not as Scripture.",
        "3": "Article 6: read 'for example of life', not to establish doctrine."
      }
    ],
    "succession": [
      "Y",
      "Y",
      "P",
      "Y",
      "N",
      "N",
      {
        "2": "Kept in Sweden and Finland; not elsewhere."
      }
    ],
    "ministry": [
      "Y",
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
      "Y",
      "N",
      {
        "2": "One holy Church to continue forever (Augsburg Confession, art. 7).",
        "4": "Westminster 25.2: the visible catholic Church.",
        "5": "Spiritual unity held; the visible Church held to be in ruins."
      }
    ],
    "sola-scriptura": [
      "N",
      "N",
      "Y",
      "Y",
      "Y",
      "Y"
    ],
    "sola-fide": [
      "N",
      "N",
      "Y",
      "Y",
      "Y",
      "Y",
      {
        "3": "Article 11."
      }
    ],
    "security": [
      "N",
      "N",
      "N",
      "P",
      "Y",
      "Y",
      {
        "2": "The Formula of Concord teaches that the regenerate can fall away.",
        "3": "Article 17 teaches predestination; Anglicans divided on assurance."
      }
    ],
    "church-ages": [
      "N",
      "N",
      "N",
      "N",
      "P",
      "Y",
      {
        "4": "Some Puritan commentators (Brightman, Mede); in no confession."
      }
    ],
    "no-clergy": [
      "N",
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
      "N",
      "Y"
    ],
    "rapture": [
      "N",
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
      "N",
      "Y"
    ],
    "bethesda": [
      "N",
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
      "N",
      "P",
      "Y",
      {
        "2": "Augsburg Confession, art. 17, condemns it.",
        "3": "The 1553 Articles condemned millenarians.",
        "4": "Held by some Puritans; in no confession."
      }
    ],
    "virgin-birth": [
      "Y",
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
      "Y",
      "Y",
      {
        "5": "Held; Christ's one return is divided into two comings (see the rapture)."
      }
    ],
    "theotokos": [
      "Y",
      "Y",
      "Y",
      "Y",
      "P",
      "N",
      {
        "4": "Calvin avoided the title as open to misuse.",
        "5": "Darby: 'I do not accept the title even of the Mother of God.'"
      }
    ],
    "confirmation": [
      "Y",
      "Y",
      "P",
      "P",
      "N",
      "N",
      {
        "1": "Chrismation, given with baptism.",
        "2": "Kept as a rite, not a sacrament.",
        "3": "Kept as a rite (Order of Confirmation); not a sacrament (Article 25)."
      }
    ],
    "anointing": [
      "Y",
      "Y",
      "N",
      "N",
      "N",
      "N",
      {
        "3": "In the 1549 Prayer Book; removed in 1552."
      }
    ],
    "marriage": [
      "Y",
      "Y",
      "N",
      "N",
      "N",
      "N",
      {
        "3": "Article 25: not to be counted a sacrament of the Gospel."
      }
    ],
    "images": [
      "Y",
      "Y",
      "P",
      "N",
      "N",
      "N",
      {
        "2": "Images kept in churches as reminders; not venerated."
      }
    ],
    "transubstantiation": [
      "Y",
      "P",
      "N",
      "N",
      "N",
      "N",
      {
        "1": "A real change is confessed; the scholastic terms are not binding (the Synod of Jerusalem, 1672, used them).",
        "2": "Real Presence held; transubstantiation rejected.",
        "3": "Article 28 rejects it."
      }
    ],
    "purgatory": [
      "Y",
      "N",
      "N",
      "N",
      "N",
      "N",
      {
        "3": "Article 22 rejects it."
      }
    ],
    "seven": [
      "Y",
      "P",
      "N",
      "N",
      "N",
      "N",
      {
        "1": "Seven mysteries commonly counted since the 13th century; the number is not dogmatically fixed.",
        "2": "Two sacraments, sometimes three.",
        "3": "Article 25: two sacraments of the Gospel."
      }
    ],
    "indulgences": [
      "Y",
      "N",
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
      "N",
      "N"
    ],
    "assumption": [
      "Y",
      "P",
      "N",
      "N",
      "N",
      "N",
      {
        "1": "The Dormition and Mary's bodily taking up are widely held, not defined."
      }
    ],
    "primacy": [
      "Y",
      "P",
      "N",
      "N",
      "N",
      "N",
      {
        "1": "Rome's primacy of honour in the first millennium; universal jurisdiction rejected."
      }
    ],
    "two-wills": [
      "Y",
      "Y",
      "Y",
      "Y",
      "Y",
      "Y"
    ],
    "relics": [
      "Y",
      "Y",
      "N",
      "N",
      "N",
      "N",
      {
        "2": "Relics kept in some churches; not venerated."
      }
    ],
    "infallibility": [
      "Y",
      "N",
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
      "title": "Dublin, 1827 to 1834",
      "range": "1800",
      "hl": "dropped>=1827",
      "text": "Darby, a priest of the Church of Ireland, leaves its ministry between 1827 and 1834. The Brethren give up what the Church of England had kept: bishops, an ordained ministry, confirmation, absolution, baptismal regeneration, the title Mother of God and a visible Church continuing in history."
    },
    {
      "title": "Twenty-one years",
      "range": "1800",
      "hl": "added>=1800",
      "text": "Between 1827 and 1848 the Brethren add the ruin of the Church, the secret rapture, dispensations with Israel and the Church kept apart, and separation from evil as the ground of unity. Hatched segments mark antecedents; none of these has an explicit witness before 1827."
    },
    {
      "title": "The question",
      "range": "all",
      "hl": "lane:kept,lane:form",
      "text": "The Bible the Brethren read and the Trinity they confess both came through the councils of the fourth and fifth centuries. If those councils could be trusted with the canon and the creed, why not with baptism, the Eucharist and the bishops who sat in them?"
    }
  ],
  "compareNote": "Lutheran = the Book of Concord. Anglican = the 1662 Prayer Book and the Thirty-Nine Articles, the formularies Darby left; modern Anglican practice varies. Reformed = Westminster and the continental confessions. Exclusive Brethren = Kelly-Lowe-Glanton teaching."
};
