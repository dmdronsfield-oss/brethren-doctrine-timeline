// Doctrine data for the timeline. Years are AD.
// start = first clear witness; def = formal definition (optional);
// end = year dropped in this line (lane "dropped") or year the meaning changed (lane "form").
const STEM = "https://www.stempublishing.com/authors/darby/";
const NA = "https://www.newadvent.org/fathers/";

window.TIMELINE = {
  title: "Received, dropped, added",
  subtitle: "Doctrines in the Exclusive Brethren line, from the apostles to Kelly-Lowe-Glanton",
  lanes: {
    kept:    { label: "Kept", short: "Kept", desc: "Ancient doctrines the Brethren still hold, received through the Church." },
    form:    { label: "Form kept, meaning dropped", short: "Form only", desc: "The practice survives but its historic meaning was dropped." },
    dropped: { label: "Dropped", short: "Dropped", desc: "Held from the early centuries; abandoned in this line. Sorted by when each was dropped. The dashed line shows the doctrine still held by the Catholic Church." },
    added:   { label: "Added", short: "Added", desc: "No witness before the date shown." }
  },
  markers: [
    { year: 325, label: "Nicaea" },
    { year: 381, label: "Constantinople" },
    { year: 451, label: "Chalcedon" },
    { year: 1517, label: "Reformation" },
    { year: 1827, label: "Darby" },
    { year: 1848, label: "Bethesda" }
  ],
  lineage: [
    { from: 33,   to: 1534, label: "Catholic Church", detail: "One Church in England until the breach with Rome." },
    { from: 1534, to: 1827, label: "Church of England and Ireland", detail: "Darby ordained deacon 1825, priest 1826, Church of Ireland." },
    { from: 1827, to: 1848, label: "Brethren", detail: "Dublin breaking of bread 1827 to 1829; Plymouth 1831." },
    { from: 1848, to: 2026, label: "Exclusive Brethren", detail: "Bethesda 1848. Divisions: Kelly 1881, Lowe 1890, Glanton 1908. Reunions 1926 to 1974 brought Kelly, Lowe and Glanton together." }
  ],
  doctrines: [
    // ---------- KEPT ----------
    { id: "trinity", name: "The Trinity", lane: "kept", start: 180, def: 381,
      startLabel: "c. 180, Theophilus", defLabel: "325 Nicaea; 381 Constantinople",
      summary: "One God in three Persons. The word first appears c. 180; the doctrine is defined at Nicaea (325) and Constantinople (381).",
      witnesses: [
        { date: "c. 180", who: "Theophilus of Antioch", work: "To Autolycus 2.15", quote: "the three days which were before the luminaries, are types of the Trinity, of God, and His Word, and His wisdom.", url: NA + "02042.htm" },
        { date: "c. 213", who: "Tertullian", work: "Against Praxeas 2", quote: "the mystery of the dispensation is still guarded, which distributes the Unity into a Trinity", url: NA + "0317.htm" },
        { date: "381", who: "Council of Constantinople", work: "Creed", quote: "the Lord and Giver of life, who proceeds from the Father, who with the Father and the Son together is worshipped and glorified", url: NA + "3808.htm" }
      ],
      brethren: "Held without reserve. The definition the Brethren hold is the one the councils gave." },

    { id: "deity", name: "Deity of Christ", lane: "kept", start: 107, def: 325,
      startLabel: "c. 107, Ignatius", defLabel: "325 Nicaea",
      summary: "Christ is true God, of one substance with the Father.",
      witnesses: [
        { date: "c. 107", who: "Ignatius of Antioch", work: "Ephesians 7", quote: "There is one Physician who is possessed both of flesh and spirit; both made and not made; God existing in flesh", url: NA + "0104.htm" },
        { date: "325", who: "Council of Nicaea", work: "Creed", quote: "the only-begotten of his Father, of the substance of the Father, God of God, Light of Light, very God of very God", url: NA + "3801.htm" }
      ],
      brethren: "Held without reserve." },

    { id: "natures", name: "Two natures in one Person", lane: "kept", start: 107, def: 451,
      startLabel: "c. 107, Ignatius", defLabel: "451 Chalcedon",
      summary: "Christ is one Person in two natures, divine and human.",
      witnesses: [
        { date: "c. 107", who: "Ignatius of Antioch", work: "Ephesians 7", quote: "both made and not made; God existing in flesh; true life in death; both of Mary and of God", url: NA + "0104.htm" },
        { date: "451", who: "Council of Chalcedon", work: "Definition of the Faith", quote: "in Two Natures unconfusedly, unchangeably, indivisibly, inseparably", url: "https://en.wikipedia.org/wiki/Chalcedonian_Definition" }
      ],
      brethren: "Held without reserve." },

    { id: "canon-nt", name: "27-book New Testament", lane: "kept", start: 180, def: 397,
      startLabel: "c. 180, the four Gospels in Irenaeus", defLabel: "367 Athanasius; 393 Hippo; 397 Carthage",
      summary: "The New Testament as 27 books. The list is first given whole by Athanasius in 367 and fixed by the African councils of 393 and 397.",
      witnesses: [
        { date: "c. 180", who: "Irenaeus", work: "Against Heresies 3.11.8", quote: "It is not possible that the Gospels can be either more or fewer in number than they are.", url: NA + "0103311.htm" },
        { date: "367", who: "Athanasius", work: "Festal Letter 39", quote: "These are fountains of salvation... Let no man add to these, neither let him take ought from these.", url: NA + "2806039.htm" }
      ],
      brethren: "Held without reserve. The list the Brethren use is the list the councils fixed." },

    { id: "lords-day", name: "Weekly Lord's Supper on Sunday", lane: "kept", start: 100,
      startLabel: "c. 100, Didache",
      summary: "The Church gathers on the Lord's day to break bread.",
      witnesses: [
        { date: "c. 100", who: "Didache", work: "14", quote: "But every Lord's day gather yourselves together, and break bread, and give thanksgiving after having confessed your transgressions, that your sacrifice may be pure.", url: NA + "0714.htm" },
        { date: "c. 155", who: "Justin Martyr", work: "First Apology 67", quote: "on the day called Sunday, all who live in cities or in the country gather together to one place", url: NA + "0126.htm" }
      ],
      brethren: "Kept. The Breaking of Bread every Lord's day is the centre of Brethren worship. The same Didache passage calls it a sacrifice." },

    // ---------- FORM ONLY ----------
    { id: "household-baptism", name: "Infant (household) baptism", lane: "form", start: 180, end: 1827,
      startLabel: "c. 180, Irenaeus", endLabel: "1820s, meaning changed",
      summary: "Exclusive Brethren baptise their households, infants included, but deny that baptism gives new life.",
      witnesses: [
        { date: "c. 180", who: "Irenaeus", work: "Against Heresies 2.22.4", quote: "He came to save all through means of Himself; all, I say, who through Him are born again to God, infants, and children, and boys, and youths, and old men.", url: NA + "0103222.htm" },
        { date: "c. 244", who: "Origen", work: "Commentary on Romans 5.9", quote: "The Church received from the apostles the tradition of giving baptism even to infants." },
        { date: "253", who: "Cyprian and the Council of Carthage", work: "Epistle 58", quote: "the mercy and grace of God is not to be refused to any one born of man", url: NA + "050658.htm" }
      ],
      darby: { date: "undated letter", work: "Baptism: not the communication of life", quote: "Baptism is not communication of life.", url: STEM + "ECCLESIA/20018E.html" },
      brethren: "The rite is kept; its meaning, new birth, is denied." },

    { id: "creeds", name: "The creeds", lane: "form", start: 200, def: 381, end: 1827,
      startLabel: "c. 200, Old Roman Creed", defLabel: "325 and 381", endLabel: "1820s, set aside",
      summary: "The content of the creeds is held; the creeds themselves are never said and have no authority.",
      witnesses: [
        { date: "c. 200", who: "Old Roman Creed", work: "baptismal profession, the ancestor of the Apostles' Creed", quote: "I believe in God the Father almighty; and in Christ Jesus His only Son, our Lord" },
        { date: "381", who: "Council of Constantinople", work: "Creed", quote: "one, holy, catholic and apostolic Church", url: NA + "3808.htm" }
      ],
      brethren: "The doctrine of the creeds is held. The creeds as a rule of faith are set aside." },

    // ---------- DROPPED ----------
    { id: "real-presence", name: "Real Presence", lane: "dropped", start: 107, def: 1215, end: 1525,
      startLabel: "c. 107, Ignatius", defLabel: "1215 Lateran IV", endLabel: "1525 Zwingli",
      summary: "The bread and wine become the body and blood of Christ. Luther kept it; Zwingli dropped it in 1525. The Brethren hold a memorial view.",
      witnesses: [
        { date: "c. 107", who: "Ignatius of Antioch", work: "Smyrnaeans 7", quote: "They abstain from the Eucharist and from prayer, because they confess not the Eucharist to be the flesh of our Saviour Jesus Christ, which suffered for our sins", url: NA + "0109.htm" },
        { date: "c. 155", who: "Justin Martyr", work: "First Apology 66", quote: "not as common bread and common drink do we receive these... the food which is blessed by the prayer of His word... is the flesh and blood of that Jesus who was made flesh.", url: NA + "0126.htm" }
      ],
      dropBy: "Zwingli, Commentary on True and False Religion, 1525: 'is' means 'signifies'. Luther kept the Real Presence (Marburg, 1529).",
      darby: { date: "undated", work: "In reply to some questions on the Lord's Supper", quote: "This institution presents to us the death of Christ, a dead Christ, His body broken and His blood shed; but there exists no dead Christ.", url: STEM + "ECCLESIA/20020E.html" },
      brethren: "A memorial of the death of Christ." },

    { id: "sacrifice", name: "The Eucharist as sacrifice", lane: "dropped", start: 100, def: 1562, end: 1520,
      startLabel: "c. 100, Didache", defLabel: "1562 Trent", endLabel: "1520s, the Reformers",
      summary: "The Eucharist is the pure offering foretold in Malachi 1:11.",
      witnesses: [
        { date: "c. 100", who: "Didache", work: "14", quote: "that your sacrifice may be pure... For this is that which was spoken by the Lord: In every place and time offer to me a pure sacrifice", url: NA + "0714.htm" },
        { date: "c. 180", who: "Irenaeus", work: "Against Heresies 4.17.5", quote: "the new oblation of the new covenant; which the Church receiving from the apostles, offers to God throughout all the world", url: NA + "0103417.htm" }
      ],
      dropBy: "All the Reformers, 1520s.",
      brethren: "Rejected." },

    { id: "regeneration", name: "Baptismal regeneration", lane: "dropped", start: 155, end: 1525,
      startLabel: "c. 155, Justin", endLabel: "1520s, Zwingli",
      summary: "Baptism is the washing of new birth. Luther kept it; Zwingli and the Anabaptists dropped it.",
      witnesses: [
        { date: "c. 155", who: "Justin Martyr", work: "First Apology 61", quote: "Then they are brought by us where there is water, and are regenerated in the same manner in which we were ourselves regenerated.", url: NA + "0126.htm" },
        { date: "c. 180", who: "Irenaeus", work: "Against Heresies 2.22.4", quote: "all, I say, who through Him are born again to God, infants, and children", url: NA + "0103222.htm" }
      ],
      dropBy: "Zwingli and the Anabaptists, 1520s. Luther kept it (Small Catechism, 1529).",
      darby: { date: "undated letter", work: "Baptism: not the communication of life", quote: "Baptism is not communication of life.", url: STEM + "ECCLESIA/20018E.html" },
      brethren: "Rejected." },

    { id: "succession", name: "Bishops and apostolic succession", lane: "dropped", start: 96, end: 1827,
      startLabel: "c. 96, Clement of Rome", endLabel: "1827, Darby",
      summary: "The apostles appointed bishops and provided for their succession. The Church of England kept bishops; Darby gave them up.",
      witnesses: [
        { date: "c. 96", who: "Clement of Rome", work: "1 Clement 44", quote: "they appointed those already mentioned, and afterwards gave instructions, that when these should fall asleep, other approved men should succeed them in their ministry.", url: NA + "1010.htm" },
        { date: "c. 107", who: "Ignatius of Antioch", work: "Smyrnaeans 8", quote: "Wherever the bishop shall appear, there let the multitude also be; even as, wherever Jesus Christ is, there is the Catholic Church.", url: NA + "0109.htm" },
        { date: "c. 180", who: "Irenaeus", work: "Against Heresies 3.3.1", quote: "we are in a position to reckon up those who were by the apostles instituted bishops in the Churches, and the succession of these men to our own times", url: NA + "0103303.htm" }
      ],
      dropBy: "Reformed churches, 1520s to 1560s. The Church of England kept bishops. Darby, a priest of the Church of Ireland, left that ministry from 1827.",
      darby: { date: "undated", work: "Episcopacy: what ground is there in Scripture or History...", quote: "it is perfectly clear that in scripture bishops and elders are the same thing", url: STEM + "ECCLESIA/20024E.html" },
      brethren: "Rejected: no bishops and no succession." },

    { id: "ministry", name: "Ordained ministry", lane: "dropped", start: 96, end: 1827,
      startLabel: "c. 96, Clement of Rome", endLabel: "1827 to 1828, Darby",
      summary: "An ordered ministry of bishops, presbyters and deacons. Every Reformer kept an ordained ministry; the Brethren dropped it.",
      witnesses: [
        { date: "c. 96", who: "Clement of Rome", work: "1 Clement 42", quote: "they appointed the first-fruits [of their labours], having first proved them by the Spirit, to be bishops and deacons of those who should afterwards believe.", url: NA + "1010.htm" },
        { date: "c. 107", who: "Ignatius of Antioch", work: "Magnesians 6", quote: "your bishop presides in the place of God, and your presbyters in the place of the assembly of the apostles, along with your deacons", url: NA + "0105.htm" }
      ],
      dropBy: "Darby, 1827 to 1828. Luther, Calvin and Cranmer all kept an ordained ministry.",
      darby: { date: "c. 1834, published later", work: "The Notion of a Clergyman", quote: "The Notion of a Clergyman, dispensationally the sin against the Holy Ghost.", url: STEM + "ECCLESIA/01003E.html" },
      brethren: "No clergy. Open ministry under the guidance of the Spirit." },

    { id: "visible-church", name: "One visible Church", lane: "dropped", start: 107, def: 381, end: 1828,
      startLabel: "c. 107, Ignatius", defLabel: "381 Creed", endLabel: "1828, Darby",
      summary: "The Church is one visible body. The Reformers held it too; Darby replaced it with the ruin of the Church.",
      witnesses: [
        { date: "c. 107", who: "Ignatius of Antioch", work: "Smyrnaeans 8", quote: "wherever Jesus Christ is, there is the Catholic Church.", url: NA + "0109.htm" },
        { date: "251", who: "Cyprian", work: "On the Unity of the Church 6", quote: "He can no longer have God for his Father, who has not the Church for his mother.", url: NA + "050701.htm" },
        { date: "1646", who: "Westminster Confession", work: "25.2", quote: "The visible Church, which is also catholic or universal under the gospel... out of which there is no ordinary possibility of salvation." }
      ],
      dropBy: "Darby, 1828. Even the Westminster divines still held a visible catholic Church.",
      darby: { date: "1828", work: "Considerations on the Nature and Unity of the Church of Christ", quote: "Where two or three are gathered together in His name, His name is recorded there for blessing", url: STEM + "ECCLESIA/01002E.html" },
      brethren: "The visible Church is in ruins; unity is found in gathering to the Lord's name apart from it." },

    { id: "confession", name: "Confession and absolution", lane: "dropped", start: 100, def: 1215, end: 1530,
      startLabel: "c. 100, Didache", defLabel: "1215 Lateran IV", endLabel: "1530s, Reformed churches",
      summary: "Sins confessed are forgiven through the Church's ministers. The Lutherans kept private absolution.",
      witnesses: [
        { date: "c. 100", who: "Didache", work: "4", quote: "In the church you shall acknowledge your transgressions", url: NA + "0714.htm" },
        { date: "251", who: "Cyprian", work: "On the Lapsed 29", quote: "each one should confess his own sin, while he who has sinned is still in this world, while his confession may be received, while the satisfaction and remission made by the priests are pleasing to the Lord.", url: NA + "050703.htm" },
        { date: "1530", who: "Augsburg Confession", work: "Article 11", quote: "Private Absolution ought to be retained in the churches" }
      ],
      dropBy: "Reformed churches, 1530s. The Lutherans kept private absolution.",
      brethren: "Rejected." },

    { id: "dead", name: "Prayer for the dead", lane: "dropped", start: 190, end: 1530,
      startLabel: "c. 190, Abercius", endLabel: "1520s to 1530s, the Reformers",
      summary: "The Church prays and offers for the faithful departed.",
      witnesses: [
        { date: "c. 190", who: "Epitaph of Abercius", work: "Hierapolis", quote: "Let every friend who observes this pray for me.", url: "https://en.wikipedia.org/wiki/Inscription_of_Abercius" },
        { date: "c. 211", who: "Tertullian", work: "The Chaplet 3", quote: "As often as the anniversary comes round, we make offerings for the dead as birthday honours.", url: NA + "0304.htm" }
      ],
      dropBy: "The Reformers, 1520s to 1530s.",
      brethren: "Rejected." },

    { id: "saints", name: "Intercession of the saints", lane: "dropped", start: 233, end: 1530,
      startLabel: "c. 233, Origen", endLabel: "1530s, the Reformers",
      summary: "The saints in heaven pray for the Church on earth.",
      witnesses: [
        { date: "c. 233", who: "Origen", work: "On Prayer 11", text: "Teaches that the saints who have died pray alongside those still on earth." },
        { date: "3rd century", who: "Roman catacomb inscriptions", work: "", text: "Graffiti ask the martyrs Peter and Paul to pray for the writers." }
      ],
      dropBy: "The Reformers, 1530s (Apology of the Augsburg Confession, 1531, art. 21).",
      brethren: "Rejected." },

    { id: "ever-virgin", name: "Mary ever-virgin", lane: "dropped", start: 150, def: 553, end: 1800,
      startLabel: "c. 150, Protoevangelium of James", defLabel: "553 Constantinople II", endLabel: "no single date",
      summary: "Mary remained a virgin all her life. Luther and Zwingli still affirmed it; it fell out of Protestant teaching later, at no single date.",
      witnesses: [
        { date: "c. 150", who: "Protoevangelium of James", work: "19 to 20", text: "Narrates Mary's virginity in childbirth.", url: NA + "0847.htm" },
        { date: "553", who: "Second Council of Constantinople", work: "Anathemas", text: "Calls Mary 'ever-virgin'.", url: NA + "3812.htm" }
      ],
      dropBy: "No single date. Luther and Zwingli affirmed it; later Protestantism let it go. The bar ends at 1800 to mark a gradual loss.",
      brethren: "Not held.", approx: true },

    { id: "deutero", name: "Deuterocanonical books", lane: "dropped", start: 393, def: 1546, end: 1534,
      startLabel: "393 Hippo; 397 Carthage", defLabel: "1546 Trent", endLabel: "1534 Luther; 1826 Bible Society",
      summary: "Tobit, Judith, Wisdom, Sirach, Baruch and Maccabees belong to the Old Testament.",
      witnesses: [
        { date: "397", who: "Council of Carthage", work: "Canon list", text: "Lists Tobit, Judith and two books of Maccabees among the canonical Scriptures." },
        { date: "1442", who: "Council of Florence", work: "Cantate Domino", text: "Repeats the same list." }
      ],
      dropBy: "Luther's 1534 Bible moved them to an appendix. Westminster (1646) excluded them. The British and Foreign Bible Society stopped printing them in 1826.",
      brethren: "Not held as Scripture." },

    // ---------- ADDED ----------
    { id: "sola-scriptura", name: "Sola scriptura", lane: "added", start: 1519, def: 1646,
      startLabel: "1519 Leipzig", defLabel: "1577 Formula of Concord; 1646 Westminster",
      summary: "Scripture alone as the sole rule of faith, judging councils and tradition.",
      witnesses: [
        { date: "1519", who: "Martin Luther", work: "Leipzig Disputation", text: "Luther argues that councils can err.", url: "https://en.wikipedia.org/wiki/Leipzig_Debate" },
        { date: "1646", who: "Westminster Confession", work: "1.6", quote: "unto which nothing at any time is to be added, whether by new revelations of the Spirit, or traditions of men." }
      ],
      brethren: "Held.", noBefore: "No writer before the sixteenth century makes Scripture the only rule over the Church's tradition and councils." },

    { id: "sola-fide", name: "Sola fide", lane: "added", start: 1520,
      startLabel: "1520 Luther",
      summary: "Justification by faith alone.",
      witnesses: [
        { date: "1520", who: "Martin Luther", work: "The Freedom of a Christian", url: "https://en.wikipedia.org/wiki/On_the_Freedom_of_a_Christian", text: "Sets out justification by faith alone." },
        { date: "1522", who: "Martin Luther", work: "September Testament, Romans 3:28", quote: "allein durch den Glauben (by faith alone)" }
      ],
      brethren: "Held." },

    { id: "security", name: "Eternal security", lane: "added", start: 1536, def: 1619,
      startLabel: "1536 Calvin", defLabel: "1619 Dort",
      summary: "The believer can be certain that he will never fall away.",
      witnesses: [
        { date: "428", who: "Augustine", work: "On the Gift of Perseverance", text: "Teaches perseverance as God's gift to the elect, but holds that no one can be sure he has it without special revelation. Shown for contrast." },
        { date: "1536", who: "John Calvin", work: "Institutes of the Christian Religion", text: "Teaches the believer's assurance of final perseverance." },
        { date: "1619", who: "Synod of Dort", work: "Fifth Head of Doctrine", text: "Defines the perseverance of the saints." }
      ],
      brethren: "Held." },

    { id: "no-clergy", name: "No clergy; open ministry", lane: "added", start: 1827,
      startLabel: "1827 to 1829, Dublin",
      summary: "No ordained ministry; any brother may speak as the Spirit leads.",
      witnesses: [
        { date: "1827 to 1829", who: "Groves, Bellett, Cronin, Darby", work: "Dublin", text: "Breaking of bread without clergy." }
      ],
      darby: { date: "c. 1834, published later", work: "The Notion of a Clergyman", quote: "The Notion of a Clergyman, dispensationally the sin against the Holy Ghost.", url: STEM + "ECCLESIA/01003E.html" },
      brethren: "Held." },

    { id: "ruin", name: "The ruin of the Church", lane: "added", start: 1828,
      startLabel: "1828; explicit by 1836",
      summary: "The Church as a dispensation has failed and will not be restored.",
      witnesses: [],
      darby: { date: "1836", work: "The Apostasy of the Successive Dispensations (Christian Witness vol. 3)", quote: "there is no instance of the restoration of a dispensation afforded us, though there might be partial revivals of it through faith.", url: STEM + "ECCLESIA/01009E.html" },
      darby2: { date: "1843", work: "Remarks on the State of the Church", quote: "The fact that its ruin is an opportunity for marked faithfulness on the part of individuals, in nowise affects the truth established by these passages.", url: STEM + "ECCLESIA/01014F.html" },
      brethren: "Held. Assumed throughout the Brethren reading of Revelation 2 and 3." },

    { id: "rapture", name: "Pre-tribulation rapture", lane: "added", start: 1827, def: 1840,
      startLabel: "1827, by Darby's account; 1830 in print", defLabel: "1840 Hopes of the Church of God",
      summary: "The Church is caught up before the tribulation; Christ comes for His saints before He comes with them.",
      witnesses: [
        { date: "1831 to 1833", who: "Powerscourt conferences", work: "", text: "Prophecy meetings at Powerscourt House where the scheme spread.", url: STEM + "letters/51002E.html" },
        { date: "1909", who: "Scofield Reference Bible", work: "", text: "Popularises it in America." }
      ],
      darby: { date: "1830", work: "Christian Herald, December 1830", quote: "daily looking for the Lord, i.e., to be caught up to meet Him in the air in order to His judging of the nations.", url: STEM + "PROPHET/02002E.html" },
      darby2: { date: "1879", work: "Letters 2:344", quote: "What set me free in 1827 is still the theme on which my soul dwells", url: STEM + "letters/52344E.html" },
      darby3: { date: "1866", work: "Dr Capadose and the Dutch Reformed Church", quote: "what was a matter of principle forty years ago is now verifying before our eyes. The doctrines of the Church, of the rapture of the saints, are a relief", url: STEM + "ECCLESIA/14014E.html" },
      brethren: "Held." },

    { id: "dispensations", name: "Dispensations; Israel and the Church kept apart", lane: "added", start: 1836, def: 1840,
      startLabel: "1836", defLabel: "1840 Geneva lectures",
      summary: "History falls into dispensations, each ending in failure. Israel has earthly promises; the Church has a heavenly calling; the kingdom is postponed.",
      witnesses: [],
      darby: { date: "1840", work: "The Hopes of the Church of God, lecture 1", quote: "they would better understand the nature of the earthly promises made to the Jews, and would learn to separate them from those which refer to us Gentiles", url: STEM + "PROPHET/02011E.html" },
      darby2: { date: "1836", work: "The Apostasy of the Successive Dispensations", quote: "in every instance, there was total and immediate failure as regarded man", url: STEM + "ECCLESIA/01009E.html" },
      brethren: "Held." },

    { id: "church-ages", name: "Seven churches as seven ages", lane: "added", start: 1627, def: 1839,
      startLabel: "1627 Mede", defLabel: "1839 Darby",
      summary: "Revelation 2 and 3 as a consecutive history of the Church, with Thyatira as Rome continuing to the end. Victorinus and Tyconius read the seven as one universal Church, not as successive ages.",
      witnesses: [
        { date: "1627", who: "Joseph Mede", work: "Clavis Apocalyptica", text: "First clean form of the successive-ages reading." }
      ],
      darby: { date: "1839", work: "Notes on the Revelation", quote: "that was given which, as I doubt not, gives a full consecutive history of the church till He comes.", url: STEM + "PROPHET/02009E_A.html" },
      darby2: { date: "1852", work: "Seven Lectures on the Prophetical Addresses to the Seven Churches", quote: "The church as a whole has proved to be in a hopeless condition", url: STEM + "PROPHET/05042E_A.html" },
      brethren: "Held." },

    { id: "bethesda", name: "Separation from evil as the basis of unity", lane: "added", start: 1848,
      startLabel: "26 August 1848, Bethesda Circular",
      summary: "Unity rests on separation from evil, and one assembly's judgement binds every assembly. This is where Exclusive and Open Brethren part.",
      witnesses: [
        { date: "1848", who: "Bethesda Circular", work: "26 August 1848", text: "Darby requires assemblies to refuse those received at Bethesda, Bristol.", url: "https://en.wikipedia.org/wiki/Exclusive_Brethren" }
      ],
      darby: { date: "1840s", work: "Separation from Evil, God's Principle of Unity", quote: "Separation from Evil, God's Principle of Unity", url: STEM + "ECCLESIA/01019E.html" },
      brethren: "Held. The defining principle of the Exclusive Brethren." },

    { id: "premil", name: "A thousand-year reign (revived)", lane: "added", start: 155, end: 426,
      startLabel: "c. 155, Justin", endLabel: "c. 426, Augustine",
      revived: 1827,
      summary: "An early opinion, held by Justin and Irenaeus, never defined, and set aside after Augustine. The Brethren revived it from the 1820s, joined to the secret rapture. The faint early segment shows the early witnesses; the solid bar shows the doctrine as this line holds it.",
      witnesses: [
        { date: "c. 155", who: "Justin Martyr", work: "Dialogue with Trypho 80", quote: "I and others, who are right-minded Christians on all points, are assured that there will be a resurrection of the dead, and a thousand years in Jerusalem", url: NA + "01286.htm" },
        { date: "c. 155", who: "Justin Martyr", work: "Dialogue with Trypho 80", quote: "many who belong to the pure and pious faith, and are true Christians, think otherwise.", url: NA + "01286.htm" },
        { date: "c. 426", who: "Augustine", work: "City of God 20.7", quote: "the Church even now is the kingdom of Christ", url: NA + "120120.htm" }
      ],
      brethren: "Held, revived by the Brethren after a gap of some fourteen centuries. Early premillennialism had no secret rapture and no separate destiny for the Church.", special: "revived" }
  ],

  // Where the traditions stand. Y = holds it, P = in part, N = does not.
  // Order: Catholic, Lutheran, Anglican, Reformed, Exclusive Brethren.
  traditions: ["Catholic", "Lutheran", "Anglican", "Reformed", "Exclusive Brethren"],
  traditionsShort: ["Cath.", "Luth.", "Angl.", "Ref.", "Excl."],
  compare: {
    "lords-day":        ["Y","P","P","P","Y", {1:"Weekly communion intended; practice varied.",2:"Sunday Communion appointed; often monthly or less in practice.",3:"Calvin wanted weekly; Geneva kept it quarterly."}],
    "trinity":          ["Y","Y","Y","Y","Y"],
    "deity":            ["Y","Y","Y","Y","Y"],
    "natures":          ["Y","Y","Y","Y","Y"],
    "canon-nt":         ["Y","Y","Y","Y","Y", {1:"Luther questioned Hebrews, James, Jude and Revelation but kept them in his Bible."}],
    "household-baptism":["Y","Y","Y","Y","P", {4:"Households baptised, but baptism is denied to give new life."}],
    "creeds":           ["Y","Y","Y","Y","P", {4:"Content held; creeds not said and carry no authority."}],
    "sacrifice":        ["Y","N","N","N","N", {2:"Article 31 rejects the sacrifices of Masses."}],
    "real-presence":    ["Y","Y","P","P","N", {1:"Christ's body and blood truly present (Augsburg Confession, art. 10).",2:"Article 28: given and received 'after an heavenly and spiritual manner'.",3:"Calvin: a real but spiritual feeding on Christ."}],
    "regeneration":     ["Y","Y","Y","P","N", {2:"Book of Common Prayer: 'this child is regenerate'.",3:"Grace conferred to the elect, not tied to the moment of baptism (Westminster 28.6)."}],
    "confession":       ["Y","Y","P","N","N", {1:"Private absolution retained (Augsburg Confession, art. 11).",2:"Absolution in the Visitation of the Sick; private confession optional."}],
    "dead":             ["Y","N","N","N","N"],
    "saints":           ["Y","P","N","N","N", {1:"Saints pray for the Church in general, but are not to be invoked (Apology, art. 21).",2:"Article 22 rejects invocation of saints."}],
    "ever-virgin":      ["Y","P","P","P","N", {1:"Luther held it; later Lutherans let it go.",2:"Held by many Anglican divines; never required.",3:"Zwingli and Calvin did not deny it; later Reformed let it go."}],
    "deutero":          ["Y","P","P","N","N", {1:"Printed in an appendix as useful to read, not as Scripture.",2:"Article 6: read 'for example of life', not to establish doctrine."}],
    "succession":       ["Y","P","Y","N","N", {1:"Kept in Sweden and Finland; not elsewhere."}],
    "ministry":         ["Y","Y","Y","Y","N"],
    "visible-church":   ["Y","Y","Y","Y","N", {1:"One holy Church to continue forever (Augsburg Confession, art. 7).",3:"Westminster 25.2: the visible catholic Church."}],
    "sola-scriptura":   ["N","Y","Y","Y","Y"],
    "sola-fide":        ["N","Y","Y","Y","Y", {2:"Article 11."}],
    "security":         ["N","N","P","Y","Y", {1:"The Formula of Concord teaches that the regenerate can fall away.",2:"Article 17 teaches predestination; Anglicans divided on assurance."}],
    "church-ages":      ["N","N","N","P","Y", {3:"Some Puritan commentators (Brightman, Mede); in no confession."}],
    "no-clergy":        ["N","N","N","N","Y"],
    "ruin":             ["N","N","N","N","Y"],
    "rapture":          ["N","N","N","N","Y"],
    "dispensations":    ["N","N","N","N","Y"],
    "bethesda":         ["N","N","N","N","Y"],
    "premil":           ["N","N","N","P","Y", {1:"Augsburg Confession, art. 17, condemns it.",2:"The 1553 Articles condemned millenarians.",3:"Held by some Puritans; in no confession."}]
  },

  intro: [
    "Every doctrine here has a date. Some go back to men who knew the apostles. Some begin in 1519. Some begin in Dublin in 1827.",
    "The Brethren hold the Trinity, the deity of Christ and the New Testament. They received all three through the Church that defined them at Nicaea, Constantinople and Carthage. In the same centuries the same Church taught bishops, baptismal regeneration and the Real Presence. The Brethren hold none of those.",
    "If the Church was in ruins, when did the ruin begin? And why trust its councils for your Bible but not for your baptism?"
  ],

  tour: [
    { title: "The first centuries", year: 200, range: "all",
      text: "By AD 200 the Church confesses Christ as God, baptises infants for new birth, calls the Eucharist His flesh, offers it as a sacrifice and is governed by bishops in succession from the apostles." },
    { title: "The councils", range: "all", hl: "lane:kept",
      text: "Nicaea, Constantinople, Carthage and Chalcedon define the Trinity, the two natures of Christ and the canon of the New Testament. The Brethren hold every one of these definitions." },
    { title: "The Reformation", range: "1500", hl: "dropped<1700,added<1600",
      text: "Between 1519 and 1536 the Reformers drop the sacrifice of the Mass, prayer for the dead and the invocation of saints, and add Scripture alone, faith alone and assurance. Luther still keeps the Real Presence, baptismal regeneration and absolution." },
    { title: "Dublin, 1827", range: "1800", hl: "dropped>=1827",
      text: "Darby, a priest of the Church of Ireland, gives up what the Reformers kept: bishops, an ordained ministry and a visible Church." },
    { title: "Twenty-one years", range: "1800", hl: "added>=1800",
      text: "Between 1827 and 1848 the Brethren add the ruin of the Church, the secret rapture, dispensations, a revived millennium and separation from evil as the ground of unity. The faint segment on the millennium row is the only early witness among them." },
    { title: "The question", range: "all", hl: "lane:kept,lane:form",
      text: "The Bible the Brethren read and the Trinity they confess both came through the councils of the fourth and fifth centuries. If those councils could be trusted with the canon and the creed, why not with baptism, the Eucharist and the bishops who sat in them?" }
  ]
};