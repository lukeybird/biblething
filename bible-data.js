// Bible Data - All 66 Canonical Books
// This file contains comprehensive summaries for each book following the structure:
// 1. Why Read This Book?
// 2. Subjects Covered (with verse references)
// 3. Historical Narrative
// 4. Archaeological Evidence
// 5. Main Theme

const categorySummaries = {
    law: "The Law (Pentateuch) consists of the first five books of the Bible, written by Moses. These books establish the foundation of God's relationship with His people, revealing His character, His covenant promises, and the system of worship that would govern Israel. They cover creation, the fall, God's call of Abraham, the Exodus from Egypt, the giving of the Law at Sinai, and Israel's preparation to enter the Promised Land. These books reveal God as Creator, Redeemer, and Lawgiver, establishing themes that run throughout Scripture.",
    history: "The Historical Books record God's work in and through the nation of Israel from their entry into Canaan through the exile and return. These books show God's faithfulness to His covenant promises, the consequences of obedience and disobedience, and how God uses both faithful and flawed leaders to accomplish His purposes. They demonstrate that God is sovereign over history and that His plans cannot be thwarted by human failure.",
    poetry: "The Poetic Books provide wisdom, worship, and reflection on life's deepest questions. They include Israel's hymnbook (Psalms), practical wisdom (Proverbs), philosophical reflection (Ecclesiastes), the problem of suffering (Job), and celebration of love (Song of Songs). These books teach us to express every emotion to God, seek wisdom, and find meaning in relationship with Him.",
    majorProphets: "The Major Prophets (so named for their length) contain God's messages to His people during times of crisis. They reveal God's holiness, call for repentance, warn of judgment, and promise restoration. These books point forward to the coming Messiah and demonstrate God's faithfulness to His covenant promises despite His people's unfaithfulness.",
    minorProphets: "The Minor Prophets (so named for their brevity) contain God's messages spanning several centuries. They address social injustice, call for repentance, warn of judgment, and promise restoration. Though shorter, these books are rich in content, revealing God's heart for justice, mercy, and His ultimate plan of redemption.",
    gospels: "The Gospels present four complementary accounts of Jesus' life, ministry, death, and resurrection. Each Gospel emphasizes different aspects of who Jesus is: Matthew presents Him as the promised King, Mark as the Servant, Luke as the perfect Man, and John as the eternal Son of God. Together they reveal the complete picture of Christ and His mission to save sinners.",
    acts: "Acts records the birth and growth of the early church through the power of the Holy Spirit. It shows how the gospel spread from Jerusalem to the ends of the earth, how God worked through the apostles, and how the church overcame obstacles to fulfill Christ's commission. It demonstrates that the church is God's instrument for reaching the world.",
    epistlesPaul: "Paul's Epistles provide theological depth and practical instruction for Christian living. They explain the gospel, address church problems, encourage believers, and provide guidance for godly living. These letters reveal how the gospel transforms individuals and communities, emphasizing faith, grace, and the work of the Holy Spirit.",
    otherEpistles: "The Other Epistles provide diverse perspectives on the Christian life. Hebrews shows Christ's superiority, James emphasizes practical faith, Peter addresses suffering, John focuses on love and assurance, and Jude warns against false teaching. Together they provide comprehensive instruction for living as followers of Christ.",
    revelation: "Revelation uses apocalyptic imagery to reveal God's ultimate plan for history. It shows Christ's return, the final judgment, the defeat of evil, and the establishment of the new heaven and earth. It encourages believers to persevere, knowing that God is in control and Christ will ultimately triumph."
};

const bibleData = {
    law: [
        {
            name: "Genesis",
            whyRead: "Genesis establishes the foundation of the Christian faith, revealing God's creation, the origin of sin, and His plan of redemption through covenant promises. Understanding Genesis helps modern Christians grasp the biblical narrative's beginning and God's character as Creator and Covenant-Keeper.",
            subjects: [
                { name: "Creation", verses: "1:1-2:3" },
                { name: "The Fall", verses: "3:1-24" },
                { name: "Covenant with Abraham", verses: "12:1-3, 15:1-21, 17:1-27" },
                { name: "God's Sovereignty", verses: "50:20" }
            ],
            historicalNarrative: "Genesis covers creation through approximately 1800 BC, spanning from Adam to Joseph. It records the primeval history (chapters 1-11) and patriarchal history (chapters 12-50), showing God's relationship with humanity and the establishment of the Israelite nation through Abraham, Isaac, Jacob, and Joseph.",
            historicalVerses: "1:1, 12:1-3, 15:5, 50:20",
            archaeologicalEvidence: "Archaeological discoveries support Genesis: the Ebla tablets (c. 2500 BC) mention cities like Sodom and Gomorrah; the Mari tablets reference names like Abraham, Isaac, and Jacob; Nuzi tablets confirm customs described in Genesis (adoption, inheritance). The flood account has parallels in ancient Near Eastern literature, suggesting a historical event.",
            mainTheme: "Genesis reveals God as the sovereign Creator who establishes covenants with humanity. Despite human sin and failure, God remains faithful to His promises, working through chosen individuals to accomplish His redemptive plan. The book establishes themes of blessing, covenant, and God's providential care that run throughout Scripture.",
            themeVerses: "1:1, 12:1-3, 50:20"
        },
        {
            name: "Exodus",
            whyRead: "Exodus reveals God's power to deliver His people and establish them as a nation under His law. Modern Christians learn about God's faithfulness, the importance of worship, and how God makes Himself known through mighty acts. The Passover foreshadows Christ's sacrifice.",
            subjects: [
                { name: "Deliverance from Egypt", verses: "1:1-15:21" },
                { name: "The Law", verses: "20:1-17" },
                { name: "Worship and Tabernacle", verses: "25:1-40:38" },
                { name: "God's Presence", verses: "33:12-23" }
            ],
            historicalNarrative: "Exodus records events around 1446-1406 BC, beginning 400 years after Joseph. It tells of Israel's enslavement in Egypt, Moses' call, the ten plagues, the Exodus, receiving the Law at Sinai, and building the Tabernacle. The book spans approximately 40 years from Egypt to the edge of the Promised Land.",
            historicalVerses: "1:8-14, 12:40-41, 20:1-17",
            archaeologicalEvidence: "Evidence supports the Exodus: the Merneptah Stele (c. 1207 BC) mentions Israel in Canaan; Egyptian records show Semitic slaves in the Delta region; the Ipuwer Papyrus describes plagues similar to Exodus; archaeological evidence of destruction layers in Canaan around 1400 BC aligns with the conquest period.",
            mainTheme: "Exodus demonstrates God's power to save and His desire to dwell with His people. Through deliverance, law, and worship, God establishes Israel as His covenant nation. The book reveals God's holiness, justice, and mercy, setting the pattern for redemption that culminates in Christ.",
            themeVerses: "3:14, 6:6-7, 20:2-3, 40:34-38"
        },
        {
            name: "Leviticus",
            whyRead: "Leviticus teaches about holiness, worship, and the seriousness of sin. While the ceremonial laws are fulfilled in Christ, modern Christians learn about God's holiness, the need for atonement, and principles of living set apart for God. It deepens understanding of Christ's perfect sacrifice.",
            subjects: [
                { name: "Sacrificial System", verses: "1:1-7:38" },
                { name: "Priesthood", verses: "8:1-10:20" },
                { name: "Holiness", verses: "11:44-45, 19:2" },
                { name: "Day of Atonement", verses: "16:1-34" }
            ],
            historicalNarrative: "Leviticus continues from Exodus, covering approximately one month at Mount Sinai (c. 1446 BC). It provides detailed instructions for worship, sacrifices, priestly duties, and holy living. The book establishes the system that would govern Israel's relationship with God for centuries.",
            historicalVerses: "1:1, 8:1-36, 16:1-34",
            archaeologicalEvidence: "Archaeological evidence confirms Levitical practices: altars and sacrificial remains found at various sites; priestly garments and implements discovered; Hittite and other ancient law codes show similar structures, confirming the book's authenticity and ancient context.",
            mainTheme: "Leviticus emphasizes God's holiness and the requirement for His people to be holy. Through detailed laws about sacrifices, purity, and conduct, it reveals the seriousness of sin and the need for atonement. The book points forward to Christ, the perfect High Priest and ultimate sacrifice.",
            themeVerses: "11:44-45, 17:11, 19:2, 20:26"
        },
        {
            name: "Numbers",
            whyRead: "Numbers shows the consequences of unbelief and God's faithfulness despite human failure. Modern Christians learn about trusting God's promises, the danger of complaining, and God's discipline. It demonstrates that God's plans cannot be thwarted by human disobedience.",
            subjects: [
                { name: "Wilderness Wandering", verses: "13:1-14:45" },
                { name: "Faith vs Unbelief", verses: "13:30-14:38" },
                { name: "God's Provision", verses: "11:1-35, 20:1-13" },
                { name: "Balaam's Prophecy", verses: "22:1-24:25" }
            ],
            historicalNarrative: "Numbers spans approximately 40 years (c. 1446-1406 BC) from Mount Sinai to the plains of Moab. It records Israel's journey, the spy mission, 40 years of wandering due to unbelief, and preparation to enter Canaan. The book bridges the Exodus generation to the conquest generation.",
            historicalVerses: "1:1, 13:1-33, 14:20-35, 20:1-13",
            archaeologicalEvidence: "Archaeological support includes: evidence of Edomite and Moabite kingdoms during this period; inscriptions mentioning Balaam found at Deir Alla; evidence of nomadic Israelite presence in the Transjordan; confirmation of place names mentioned in the text.",
            mainTheme: "Numbers reveals God's faithfulness despite human failure. Through Israel's unbelief and wandering, God demonstrates His patience, discipline, and ultimate fulfillment of His promises. The book emphasizes the importance of faith and obedience while showing God's sovereign plan cannot be thwarted.",
            themeVerses: "14:18, 23:19, 24:17"
        },
        {
            name: "Deuteronomy",
            whyRead: "Deuteronomy provides Moses' final instructions, emphasizing love for God and obedience. Modern Christians learn about wholehearted devotion, the importance of remembering God's works, and principles for godly living. Jesus quoted Deuteronomy more than any other Old Testament book.",
            subjects: [
                { name: "Love for God", verses: "6:4-9, 10:12-13" },
                { name: "Covenant Renewal", verses: "29:1-30:20" },
                { name: "Blessings and Curses", verses: "28:1-68" },
                { name: "The Great Commandment", verses: "6:4-5" }
            ],
            historicalNarrative: "Deuteronomy records Moses' speeches on the plains of Moab around 1406 BC, just before Israel entered Canaan. It reviews the Law, recounts God's faithfulness, and prepares the new generation for life in the Promised Land. This is Moses' final message before his death.",
            historicalVerses: "1:1-5, 4:44-49, 34:1-12",
            archaeologicalEvidence: "Archaeological evidence supports Deuteronomy: Hittite suzerainty treaties from this period match the covenant structure; the Moabite Stone confirms events and place names; evidence of the Transjordan region during this time period; confirmation of ancient Near Eastern treaty forms.",
            mainTheme: "Deuteronomy emphasizes loving God with all one's heart, soul, and strength. Through covenant renewal, Moses calls Israel to remember God's faithfulness and choose life through obedience. The book establishes the foundation for Israel's relationship with God in the Promised Land.",
            themeVerses: "6:4-5, 7:9, 30:19-20"
        }
    ],
    history: [
        {
            name: "Joshua",
            whyRead: "Joshua demonstrates God's faithfulness in fulfilling His promises and the importance of courage and obedience. Modern Christians learn about trusting God in challenges, the reality of spiritual warfare, and God's power to give victory. It shows how God fights for His people.",
            subjects: [
                { name: "Conquest of Canaan", verses: "1:1-12:24" },
                { name: "Faith and Courage", verses: "1:6-9" },
                { name: "God's Faithfulness", verses: "21:43-45" },
                { name: "Covenant Renewal", verses: "24:1-33" }
            ],
            historicalNarrative: "Joshua covers approximately 1406-1375 BC, recording Israel's conquest of Canaan under Joshua's leadership. It details the crossing of the Jordan, fall of Jericho, conquest of the land, division of territories, and Joshua's final charge to remain faithful to God.",
            historicalVerses: "1:1, 3:14-17, 6:1-27, 24:29-30",
            archaeologicalEvidence: "Archaeological evidence strongly supports Joshua: destruction layers at Jericho, Hazor, and other cities around 1400 BC; the Merneptah Stele (c. 1207 BC) mentions Israel in Canaan; evidence of a new culture (Israelite) appearing in the highlands; confirmation of city names and locations.",
            mainTheme: "Joshua reveals God as the faithful promise-keeper who gives victory to His people. Through the conquest, God demonstrates His power and faithfulness. The book emphasizes the importance of courage, obedience, and remembering God's works, while warning against compromise.",
            themeVerses: "1:9, 21:45, 24:15"
        },
        {
            name: "Judges",
            whyRead: "Judges reveals the cycle of sin, judgment, and deliverance, showing humanity's need for a perfect Savior. Modern Christians learn about the consequences of compromise, God's patience in using flawed leaders, and the importance of remaining faithful. It demonstrates our need for Christ as the ultimate Judge and Deliverer.",
            subjects: [
                { name: "Cycle of Sin and Deliverance", verses: "2:11-19" },
                { name: "Compromise", verses: "17:6, 21:25" },
                { name: "God's Deliverers", verses: "3:9, 6:14" }
            ],
            historicalNarrative: "Judges covers approximately 1375-1050 BC, the period between Joshua's death and the establishment of the monarchy. It records a recurring cycle: Israel sins, God allows oppression, Israel cries out, God raises a judge to deliver them, followed by a period of peace before the cycle repeats.",
            historicalVerses: "2:11-19, 17:6, 21:25",
            archaeologicalEvidence: "Archaeological evidence supports Judges: destruction layers at various cities mentioned; the Merneptah Stele confirms Israel's presence; evidence of Philistine presence in the coastal plain; confirmation of the period's political fragmentation and tribal structure.",
            mainTheme: "Judges demonstrates the human tendency toward sin and the need for godly leadership. The book shows that without a king (and ultimately, without Christ), people do what is right in their own eyes. It reveals God's patience and mercy in repeatedly delivering His people despite their unfaithfulness.",
            themeVerses: "2:11-19, 17:6, 21:25"
        },
        {
            name: "Ruth",
            whyRead: "Ruth is a beautiful story of loyalty, redemption, and God's providence. Modern Christians learn about faithfulness in difficult circumstances, God's care for the marginalized, and how God works through ordinary people. It shows that God's redemptive plan includes all people and points to Christ, our ultimate Redeemer.",
            subjects: [
                { name: "Loyalty and Faithfulness", verses: "1:16-17" },
                { name: "Redemption", verses: "4:1-12" },
                { name: "God's Providence", verses: "2:3, 4:13-17" }
            ],
            historicalNarrative: "Ruth takes place during the time of the Judges (c. 1100 BC). It tells the story of a Moabite widow who shows loyalty to her Israelite mother-in-law, follows her to Bethlehem, and through God's providence becomes the great-grandmother of King David, thus in the lineage of Christ.",
            historicalVerses: "1:1, 4:13-17",
            archaeologicalEvidence: "Archaeological evidence confirms the setting: Bethlehem's existence during this period; confirmation of ancient Near Eastern customs like gleaning and levirate marriage; evidence of Moabite-Israelite interactions; the genealogy's historical accuracy.",
            mainTheme: "Ruth reveals God's providential care and His inclusive redemptive plan. Through the story of a foreign widow, God demonstrates His faithfulness and shows how He works through ordinary acts of loyalty and kindness to accomplish His purposes. The book points to Christ, the ultimate Redeemer.",
            themeVerses: "1:16, 2:12, 4:14-15"
        },
        {
            name: "1 Samuel",
            whyRead: "1 Samuel shows the transition from judges to kings and reveals the importance of godly leadership. Modern Christians learn about the cost of disobedience, the value of a heart after God (David), and the danger of pride (Saul). It demonstrates that God looks at the heart, not outward appearance.",
            subjects: [
                { name: "Transition to Monarchy", verses: "8:1-22" },
                { name: "Heart vs Appearance", verses: "16:7" },
                { name: "Obedience vs Sacrifice", verses: "15:22" },
                { name: "David's Anointing", verses: "16:1-13" }
            ],
            historicalNarrative: "1 Samuel covers approximately 1100-1010 BC, spanning from the birth of Samuel through the reign of King Saul. It records Israel's request for a king, Saul's anointing and failure, and David's rise. The book bridges the period of judges to the establishment of the Davidic dynasty.",
            historicalVerses: "1:1, 8:4-22, 16:1-13, 31:1-13",
            archaeologicalEvidence: "Archaeological evidence supports 1 Samuel: confirmation of Philistine presence and their cities; evidence of Israelite settlements in the highlands; the Tel Dan Stele mentions the 'house of David'; confirmation of place names and political structures of the period.",
            mainTheme: "1 Samuel emphasizes that God desires obedience and a heart devoted to Him rather than outward conformity. Through the contrast between Saul and David, it reveals that true leadership comes from following God wholeheartedly. The book establishes the foundation for the Davidic covenant.",
            themeVerses: "15:22, 16:7, 13:14"
        },
        {
            name: "2 Samuel",
            whyRead: "2 Samuel reveals both the heights of godly leadership and the depths of human failure. Modern Christians learn about the consequences of sin, the importance of repentance, and God's faithfulness to His promises despite human failure. It shows God's covenant with David pointing to Christ.",
            subjects: [
                { name: "David's Reign", verses: "5:1-5" },
                { name: "Davidic Covenant", verses: "7:1-17" },
                { name: "Sin and Consequences", verses: "11:1-12:25" },
                { name: "Repentance", verses: "12:13, 24:10" }
            ],
            historicalNarrative: "2 Samuel covers approximately 1010-970 BC, focusing on David's reign as king over all Israel. It records his victories, the establishment of Jerusalem as capital, God's covenant with David, his sin with Bathsheba, Absalom's rebellion, and David's final years.",
            historicalVerses: "2:4, 5:1-5, 7:1-17, 11:1-27",
            archaeologicalEvidence: "Archaeological evidence strongly supports 2 Samuel: the Tel Dan Stele mentions the 'house of David'; evidence of Jerusalem's expansion during this period; confirmation of Davidic-era structures; evidence of Philistine and other enemy interactions mentioned in the text.",
            mainTheme: "2 Samuel reveals God's faithfulness to His covenant promises despite human sin. Through David's successes and failures, it demonstrates that God's plans cannot be thwarted by human weakness. The book establishes the Davidic covenant, pointing forward to Christ, the ultimate Son of David.",
            themeVerses: "7:12-16, 12:13, 22:2-3"
        },
        {
            name: "1 Kings",
            whyRead: "1 Kings shows the division of Israel and the consequences of idolatry. Modern Christians learn about the importance of wholehearted devotion to God, the danger of compromise, and how one person's faithfulness (like Elijah) can make a difference. It demonstrates God's power and faithfulness.",
            subjects: [
                { name: "Kingdom Division", verses: "12:1-24" },
                { name: "Idolatry", verses: "11:1-13, 18:20-40" },
                { name: "Elijah's Ministry", verses: "17:1-19:21" },
                { name: "God's Power", verses: "18:36-39" }
            ],
            historicalNarrative: "1 Kings covers approximately 970-850 BC, from Solomon's reign through the divided kingdom period. It records Solomon's wisdom and building of the temple, the kingdom's division after his death, and the ministries of prophets like Elijah during the reigns of various kings in Israel and Judah.",
            historicalVerses: "1:1, 3:5-14, 12:1-24, 18:20-40",
            archaeologicalEvidence: "Archaeological evidence supports 1 Kings: confirmation of Solomon's building projects; the Mesha Stele mentions Omri; evidence of divided kingdom structures; confirmation of Ahab's reign and interactions with neighboring kingdoms; evidence of Baal worship.",
            mainTheme: "1 Kings demonstrates that prosperity and wisdom without wholehearted devotion to God lead to disaster. Through the kingdom's division and idolatry, it reveals the consequences of compromise. The book emphasizes God's power and the importance of faithful prophets who call people back to God.",
            themeVerses: "8:27, 18:21, 19:12"
        },
        {
            name: "2 Kings",
            whyRead: "2 Kings shows the tragic consequences of persistent disobedience, leading to exile. Modern Christians learn about God's patience, the importance of heeding warnings, and God's faithfulness even in judgment. It demonstrates that God's purposes will ultimately prevail despite human failure.",
            subjects: [
                { name: "Prophets and Kings", verses: "2:1-25, 4:1-44" },
                { name: "Exile of Israel", verses: "17:1-23" },
                { name: "Exile of Judah", verses: "25:1-21" },
                { name: "God's Faithfulness", verses: "13:23, 25:27-30" }
            ],
            historicalNarrative: "2 Kings covers approximately 850-560 BC, continuing the history of the divided kingdoms. It records the ministries of Elisha and other prophets, the fall of the northern kingdom (Israel) to Assyria in 722 BC, and the fall of the southern kingdom (Judah) to Babylon in 586 BC, ending with Jehoiachin's release from prison.",
            historicalVerses: "2:1-25, 17:5-23, 25:1-21",
            archaeologicalEvidence: "Archaeological evidence strongly supports 2 Kings: Assyrian records confirm the fall of Samaria; Babylonian records confirm the fall of Jerusalem and exile; the Tel Dan Stele; confirmation of various kings mentioned; evidence of the periods and events described.",
            mainTheme: "2 Kings reveals that persistent disobedience leads to judgment, but God remains faithful to His covenant promises. Despite the exiles, God preserves a remnant and maintains the Davidic line. The book demonstrates God's sovereignty over nations and His commitment to His redemptive plan.",
            themeVerses: "17:7-23, 23:25, 25:27-30"
        },
        {
            name: "1 Chronicles",
            whyRead: "1 Chronicles emphasizes God's faithfulness to David and the importance of proper worship. Modern Christians learn about the significance of worship, God's covenant faithfulness, and how God works through history to accomplish His purposes. It provides a priestly perspective on Israel's history.",
            subjects: [
                { name: "Genealogy and History", verses: "1:1-9:44" },
                { name: "David's Reign", verses: "11:1-29:30" },
                { name: "Worship and Temple", verses: "15:1-16:43" },
                { name: "God's Covenant", verses: "17:1-27" }
            ],
            historicalNarrative: "1 Chronicles was written after the exile (c. 450-400 BC) but covers history from Adam through David's death (c. 970 BC). It focuses on the southern kingdom of Judah, emphasizing David's reign, proper worship, and the temple, providing hope to the post-exilic community.",
            historicalVerses: "1:1, 11:1-3, 17:1-27, 29:28",
            archaeologicalEvidence: "Archaeological evidence confirms the historical framework: confirmation of genealogies and historical periods; evidence of post-exilic community concerns; confirmation of Davidic and Solomonic era events; alignment with other biblical and extra-biblical sources.",
            mainTheme: "1 Chronicles emphasizes God's faithfulness to His covenant with David and the importance of proper worship. Written for post-exilic Jews, it reminds them of their heritage and God's ongoing commitment to His people. The book points to the coming Messiah from David's line.",
            themeVerses: "17:11-14, 29:11-12"
        },
        {
            name: "2 Chronicles",
            whyRead: "2 Chronicles shows the pattern of blessing for obedience and judgment for disobedience in Judah's history. Modern Christians learn about the importance of seeking God, the power of prayer and repentance, and God's faithfulness to respond when people turn to Him. It emphasizes God's presence in the temple.",
            subjects: [
                { name: "Solomon's Reign", verses: "1:1-9:31" },
                { name: "Temple Worship", verses: "5:1-7:22" },
                { name: "Obedience and Blessing", verses: "7:14" },
                { name: "Reform and Revival", verses: "29:1-36:23" }
            ],
            historicalNarrative: "2 Chronicles covers approximately 970-538 BC, focusing on the southern kingdom of Judah from Solomon through the exile. It emphasizes the temple, proper worship, and the pattern of reform and revival under various kings, ending with Cyrus's decree allowing return from exile.",
            historicalVerses: "1:1, 7:1-22, 36:22-23",
            archaeologicalEvidence: "Archaeological evidence supports 2 Chronicles: confirmation of Solomon's temple and building projects; evidence of various kings mentioned; the Cyrus Cylinder confirms the decree allowing return; confirmation of the historical framework and events.",
            mainTheme: "2 Chronicles demonstrates that God blesses those who seek Him and brings judgment on those who abandon Him. Through the pattern of reform and revival, it shows God's readiness to forgive and restore when people turn to Him. The book emphasizes God's presence and faithfulness.",
            themeVerses: "7:14, 16:9, 20:15"
        },
        {
            name: "Ezra",
            whyRead: "Ezra shows God's faithfulness in restoring His people from exile. Modern Christians learn about the importance of God's Word, the need for spiritual renewal, and how God works through faithful leaders. It demonstrates the priority of worship and obedience to Scripture in rebuilding a community.",
            subjects: [
                { name: "Return from Exile", verses: "1:1-2:70" },
                { name: "Temple Rebuilding", verses: "3:1-6:22" },
                { name: "Scripture and Reform", verses: "7:1-10:44" },
                { name: "Separation from Sin", verses: "9:1-10:17" }
            ],
            historicalNarrative: "Ezra covers approximately 538-458 BC, recording the return of exiles under Zerubbabel, the rebuilding of the temple (completed 516 BC), and Ezra's return with the second wave (458 BC) to teach the Law and lead spiritual reform. The book spans about 80 years of restoration history.",
            historicalVerses: "1:1-4, 3:10-13, 7:1-10, 10:1-17",
            archaeologicalEvidence: "Archaeological evidence strongly supports Ezra: the Cyrus Cylinder confirms the decree allowing return; confirmation of Persian administrative practices; evidence of temple rebuilding; confirmation of Ezra's role and the historical period; alignment with Nehemiah's account.",
            mainTheme: "Ezra emphasizes the centrality of God's Word and the importance of separation from sin. Through the restoration, it demonstrates God's faithfulness to His promises and the need for spiritual renewal. The book shows that true rebuilding requires both physical restoration and spiritual reform.",
            themeVerses: "7:10, 9:6-15, 10:11"
        },
        {
            name: "Nehemiah",
            whyRead: "Nehemiah demonstrates leadership through prayer, perseverance, and practical action. Modern Christians learn about balancing prayer and work, overcoming opposition, and the importance of community. It shows how God uses willing servants to accomplish His purposes despite obstacles.",
            subjects: [
                { name: "Leadership and Prayer", verses: "1:1-2:8" },
                { name: "Rebuilding the Wall", verses: "2:17-6:19" },
                { name: "Opposition and Perseverance", verses: "4:1-23, 6:1-19" },
                { name: "Spiritual Renewal", verses: "8:1-13:31" }
            ],
            historicalNarrative: "Nehemiah covers approximately 445-433 BC, focusing on Nehemiah's return to Jerusalem to rebuild the city walls. It records his prayerful leadership, the wall's completion in 52 days despite opposition, and subsequent spiritual reforms including reading the Law and renewing the covenant.",
            historicalVerses: "1:1-11, 2:17-18, 6:15-16, 8:1-12",
            archaeologicalEvidence: "Archaeological evidence supports Nehemiah: confirmation of Persian administrative practices; evidence of Jerusalem's walls and gates; the Elephantine Papyri mention Sanballat; confirmation of the historical period and Nehemiah's governorship; alignment with Ezra's account.",
            mainTheme: "Nehemiah demonstrates that effective leadership combines prayer, planning, and perseverance. Through the wall's rebuilding and spiritual renewal, it shows how God works through faithful individuals to restore His people. The book emphasizes the importance of both physical and spiritual restoration.",
            themeVerses: "2:4, 4:14, 8:8"
        },
        {
            name: "Esther",
            whyRead: "Esther reveals God's providential care even when He seems hidden. Modern Christians learn about courage in difficult circumstances, God's timing, and how God can use anyone for His purposes. It demonstrates that God is always at work, even in seemingly secular settings.",
            subjects: [
                { name: "God's Providence", verses: "4:14" },
                { name: "Courage and Risk", verses: "4:15-17" },
                { name: "Divine Timing", verses: "6:1-14" },
                { name: "Deliverance", verses: "8:1-9:32" }
            ],
            historicalNarrative: "Esther takes place during the Persian period (c. 483-471 BC) in the capital of Susa. It tells how a Jewish orphan becomes queen and, with her cousin Mordecai, saves the Jewish people from genocide planned by Haman, an official in King Xerxes' court.",
            historicalVerses: "1:1, 4:13-17, 6:1-14, 9:20-32",
            archaeologicalEvidence: "Archaeological evidence supports Esther: confirmation of Xerxes (Ahasuerus) and the Persian court; evidence of Susa as a royal capital; confirmation of Persian administrative practices; the historical framework aligns with known Persian period details.",
            mainTheme: "Esther reveals God's providential care working behind the scenes. Though God's name is never mentioned, His hand is evident throughout. The book demonstrates that God can use anyone, even in a foreign court, to accomplish His purposes and protect His people.",
            themeVerses: "4:14, 4:16, 8:17"
        }
    ],
    poetry: [
        {
            name: "Job",
            whyRead: "Job addresses the problem of suffering and God's sovereignty. Modern Christians learn about trusting God in trials, the limitations of human wisdom, and that God is worthy of worship regardless of circumstances. It demonstrates that God's ways are higher than ours and that He is present even in suffering.",
            subjects: [
                { name: "Suffering and God's Sovereignty", verses: "1:1-2:10" },
                { name: "Human Wisdom vs God's Wisdom", verses: "38:1-42:6" },
                { name: "Trust in Trials", verses: "13:15, 19:25-27" },
                { name: "God's Justice", verses: "42:7-17" }
            ],
            historicalNarrative: "Job is set in the patriarchal period (possibly around 2000-1800 BC), making it one of the oldest books in the Bible. It tells the story of a righteous man who loses everything - his wealth, children, and health - and his struggle to understand why, while maintaining his integrity before God.",
            historicalVerses: "1:1-5, 2:7-10, 42:10-17",
            archaeologicalEvidence: "While Job is a poetic work, archaeological evidence supports its ancient setting: confirmation of the Uz region; evidence of ancient Near Eastern wisdom literature traditions; confirmation of customs and practices mentioned; the book's language and structure indicate great antiquity.",
            mainTheme: "Job reveals that suffering is not always a result of personal sin and that God's ways are beyond human understanding. Through Job's trials and God's response, it demonstrates that God is sovereign, just, and worthy of trust even when His purposes are unclear. The book emphasizes faith in God's character over understanding His ways.",
            themeVerses: "1:21, 13:15, 19:25, 42:5-6"
        },
        {
            name: "Psalms",
            whyRead: "Psalms provides a model for honest prayer, worship, and relationship with God. Modern Christians learn to express every emotion to God - joy, sorrow, anger, fear, and praise. It teaches that God welcomes authentic communication and that worship is central to the Christian life.",
            subjects: [
                { name: "Worship and Praise", verses: "95:1-7, 100:1-5, 150:1-6" },
                { name: "Lament and Suffering", verses: "22:1-31, 88:1-18" },
                { name: "Trust and Refuge", verses: "23:1-6, 46:1-11, 91:1-16" },
                { name: "God's Word", verses: "1:1-6, 119:1-176" },
                { name: "Messianic Prophecy", verses: "2:1-12, 22:1-31, 110:1-7" }
            ],
            historicalNarrative: "Psalms spans approximately 1000-400 BC, with most written by David (c. 1000 BC) and others by various authors including Asaph, the sons of Korah, Solomon, and post-exilic writers. It served as Israel's hymnbook, covering every aspect of human experience and relationship with God.",
            historicalVerses: "3:1, 51:1, 90:1, 137:1",
            archaeologicalEvidence: "Archaeological evidence supports the Psalms: confirmation of Davidic authorship traditions; evidence of ancient Near Eastern hymnody; Dead Sea Scrolls preserve early Psalm manuscripts; confirmation of historical events and settings mentioned in various psalms.",
            mainTheme: "Psalms reveals that authentic relationship with God includes expressing all human emotions honestly. Through praise, lament, confession, and trust, it demonstrates that God is present in every circumstance. The book emphasizes God's character, His covenant faithfulness, and the centrality of worship in the life of faith.",
            themeVerses: "1:1-2, 23:1, 46:1, 100:5, 119:105"
        },
        {
            name: "Proverbs",
            whyRead: "Proverbs provides practical wisdom for daily living. Modern Christians learn about making wise choices, the fear of the Lord, relationships, work, speech, and character. It demonstrates that wisdom begins with revering God and applying His principles to everyday life.",
            subjects: [
                { name: "Wisdom and Folly", verses: "1:7, 9:10" },
                { name: "Speech and Words", verses: "10:19, 15:1, 18:21" },
                { name: "Work and Diligence", verses: "6:6-11, 10:4, 22:29" },
                { name: "Relationships", verses: "17:17, 18:24, 27:17" },
                { name: "The Fear of the Lord", verses: "1:7, 9:10, 15:33" }
            ],
            historicalNarrative: "Proverbs was primarily written by Solomon (c. 970-930 BC), with additions by other wise men. It represents collected wisdom literature, providing practical guidance for successful living. The book reflects the wisdom tradition of ancient Israel, emphasizing practical application of godly principles.",
            historicalVerses: "1:1, 10:1, 25:1, 30:1, 31:1",
            archaeologicalEvidence: "Archaeological evidence supports Proverbs: confirmation of Solomon's wisdom tradition; evidence of ancient Near Eastern wisdom literature; confirmation of the book's structure and authorship claims; alignment with wisdom traditions of the period.",
            mainTheme: "Proverbs emphasizes that wisdom begins with the fear of the Lord and results in practical, godly living. Through contrasting wisdom and folly, it demonstrates the benefits of following God's ways. The book provides timeless principles for relationships, work, speech, and character that lead to blessing.",
            themeVerses: "1:7, 3:5-6, 9:10, 16:3"
        },
        {
            name: "Ecclesiastes",
            whyRead: "Ecclesiastes addresses the meaninglessness of life without God. Modern Christians learn that earthly pursuits alone cannot satisfy, that life has purpose when lived in relationship with God, and to enjoy God's gifts while fearing Him. It provides perspective on what truly matters.",
            subjects: [
                { name: "Vanity of Earthly Pursuits", verses: "1:2, 2:1-11" },
                { name: "Time and Seasons", verses: "3:1-8" },
                { name: "Enjoying Life's Gifts", verses: "3:12-13, 5:18-20" },
                { name: "Fear God", verses: "12:13-14" }
            ],
            historicalNarrative: "Ecclesiastes was written by the Teacher (Qohelet), traditionally identified as Solomon (c. 935 BC), though possibly compiled later. It reflects on life's meaning through the lens of one who had experienced everything - wisdom, pleasure, work, and wealth - and found it all meaningless apart from God.",
            historicalVerses: "1:1, 1:12, 12:8-14",
            archaeologicalEvidence: "Archaeological evidence supports Ecclesiastes: confirmation of wisdom literature traditions; evidence of the book's ancient language and style; confirmation of the historical and cultural context; alignment with ancient Near Eastern philosophical traditions.",
            mainTheme: "Ecclesiastes reveals that life without God is meaningless, but life lived in relationship with Him has purpose. Through examining various pursuits, it demonstrates that true satisfaction comes from fearing God and enjoying His gifts. The book emphasizes that God will bring every deed into judgment.",
            themeVerses: "1:2, 3:11, 12:13-14"
        },
        {
            name: "Song of Songs",
            whyRead: "Song of Songs celebrates God's gift of romantic love and marriage. Modern Christians learn about the beauty of marital intimacy, the importance of waiting, and how human love reflects God's love. It demonstrates that sexuality within marriage is a gift from God to be celebrated.",
            subjects: [
                { name: "Romantic Love", verses: "1:2-4, 4:1-15" },
                { name: "Marital Intimacy", verses: "2:16, 7:10-13" },
                { name: "Waiting and Purity", verses: "2:7, 3:5, 8:4" },
                { name: "Commitment", verses: "8:6-7" }
            ],
            historicalNarrative: "Song of Songs is attributed to Solomon (c. 970-930 BC) and celebrates the love between a bride and groom. It uses poetic imagery to describe romantic and marital love, serving as a celebration of God's gift of human sexuality within the covenant of marriage.",
            historicalVerses: "1:1, 2:7, 8:6-7",
            archaeologicalEvidence: "Archaeological evidence supports Song of Songs: confirmation of Solomonic authorship traditions; evidence of ancient Near Eastern love poetry; confirmation of the book's language and imagery; alignment with wisdom and poetic traditions of the period.",
            mainTheme: "Song of Songs celebrates the beauty and purity of romantic love within marriage. Through poetic imagery, it demonstrates that human love is a gift from God, meant to be enjoyed within the boundaries He has established. The book reflects God's love for His people and the beauty of committed, intimate relationship.",
            themeVerses: "2:7, 8:6-7"
        }
    ],
    majorProphets: [
        {
            name: "Isaiah",
            whyRead: "Isaiah reveals God's holiness, judgment, and salvation. Modern Christians learn about God's character, the coming Messiah, and God's plan of redemption. It contains some of the most beautiful prophecies about Christ and demonstrates God's faithfulness to His covenant promises.",
            subjects: [
                { name: "God's Holiness", verses: "6:1-8" },
                { name: "Judgment and Hope", verses: "1:18-20, 40:1-11" },
                { name: "Messianic Prophecy", verses: "7:14, 9:6-7, 53:1-12" },
                { name: "Salvation", verses: "55:1-13" }
            ],
            historicalNarrative: "Isaiah prophesied from approximately 740-680 BC during the reigns of Uzziah, Jotham, Ahaz, and Hezekiah in Judah. The book addresses both immediate historical situations (Assyrian threat) and future events (Babylonian exile, restoration, and the coming Messiah).",
            historicalVerses: "1:1, 6:1, 7:1-16, 36:1-39:8",
            archaeologicalEvidence: "Archaeological evidence strongly supports Isaiah: confirmation of Assyrian campaigns mentioned; the Siloam Inscription confirms Hezekiah's tunnel; Dead Sea Scrolls preserve Isaiah manuscripts; confirmation of historical events and kings mentioned; alignment with Assyrian records.",
            mainTheme: "Isaiah emphasizes God's holiness and His plan of redemption through the coming Messiah. Through judgment and salvation, it reveals that God is both just and merciful. The book points forward to Christ, the Suffering Servant who would bear the sins of many, and demonstrates God's faithfulness to His covenant promises.",
            themeVerses: "6:3, 9:6-7, 53:5-6, 55:8-9"
        },
        {
            name: "Jeremiah",
            whyRead: "Jeremiah shows the cost of faithfulness and God's heart for His people. Modern Christians learn about persevering in difficult ministry, the importance of God's Word, and God's promise of a new covenant. It demonstrates that God disciplines those He loves and offers hope even in judgment.",
            subjects: [
                { name: "Call and Perseverance", verses: "1:4-10, 20:7-18" },
                { name: "God's Word", verses: "15:16, 23:29" },
                { name: "New Covenant", verses: "31:31-34" },
                { name: "False Prophets", verses: "23:1-40" }
            ],
            historicalNarrative: "Jeremiah prophesied from approximately 627-586 BC, spanning the final years of Judah before the Babylonian exile. He witnessed the fall of Jerusalem in 586 BC and continued ministering to the remnant. His ministry was marked by opposition, imprisonment, and personal suffering.",
            historicalVerses: "1:1-3, 25:1-14, 39:1-18, 52:1-34",
            archaeologicalEvidence: "Archaeological evidence strongly supports Jeremiah: confirmation of Babylonian campaigns and fall of Jerusalem; the Lachish Letters mention events from this period; confirmation of kings and officials mentioned; evidence of the historical period and events described.",
            mainTheme: "Jeremiah reveals God's heart for His people, even in judgment. Through the prophet's suffering and faithfulness, it demonstrates the cost of true ministry. The book emphasizes the new covenant God would establish, pointing to Christ, and shows that God's discipline is an expression of His love.",
            themeVerses: "1:5, 15:16, 29:11, 31:31-34"
        },
        {
            name: "Lamentations",
            whyRead: "Lamentations teaches how to grieve honestly before God. Modern Christians learn that it's okay to express deep sorrow, that God is present even in suffering, and that hope remains because of God's faithfulness. It provides a model for processing loss and tragedy with faith.",
            subjects: [
                { name: "Grief and Lament", verses: "1:1-22" },
                { name: "God's Faithfulness", verses: "3:22-24" },
                { name: "Hope in Suffering", verses: "3:19-33" },
                { name: "Repentance", verses: "5:19-22" }
            ],
            historicalNarrative: "Lamentations was written shortly after Jerusalem's fall in 586 BC, likely by Jeremiah. It consists of five poetic laments mourning the destruction of Jerusalem, the temple, and the suffering of the people. Each chapter (except 5) is an acrostic poem in Hebrew.",
            historicalVerses: "1:1, 2:1, 4:1, 5:1",
            archaeologicalEvidence: "Archaeological evidence supports Lamentations: confirmation of Jerusalem's destruction in 586 BC; evidence of the Babylonian siege; confirmation of the historical events and suffering described; alignment with Jeremiah's account and archaeological findings.",
            mainTheme: "Lamentations demonstrates that honest grief before God is part of authentic faith. Through the depths of sorrow, it reveals that God's mercies are new every morning and His faithfulness endures. The book shows that even in the darkest times, hope remains because of who God is.",
            themeVerses: "3:22-24, 3:31-33, 5:19"
        },
        {
            name: "Ezekiel",
            whyRead: "Ezekiel reveals God's glory, the seriousness of sin, and the promise of restoration. Modern Christians learn about God's holiness, individual responsibility, the work of the Holy Spirit, and God's plan to restore His people. It emphasizes that God acts so people will know He is the Lord.",
            subjects: [
                { name: "God's Glory", verses: "1:1-28, 10:1-22" },
                { name: "Individual Responsibility", verses: "18:1-32" },
                { name: "The Holy Spirit", verses: "36:26-27, 37:1-14" },
                { name: "Restoration", verses: "36:1-38, 37:1-28" }
            ],
            historicalNarrative: "Ezekiel prophesied from approximately 593-571 BC among the exiles in Babylon. He was both a priest and prophet, ministering to those taken captive in 597 BC. His ministry included dramatic symbolic acts, visions of God's glory, messages of judgment, and promises of restoration.",
            historicalVerses: "1:1-3, 33:21-22, 40:1",
            archaeologicalEvidence: "Archaeological evidence supports Ezekiel: confirmation of Babylonian exile period; evidence of Jewish communities in Babylon; confirmation of the Chebar River location; alignment with historical events and the exilic context.",
            mainTheme: "Ezekiel emphasizes God's glory and sovereignty, showing that He acts so people will know He is the Lord. Through judgment and restoration, it reveals God's holiness and His plan to renew His people through the Spirit. The book points to the new covenant and God's ultimate restoration of all things.",
            themeVerses: "18:4, 36:26-27, 37:1-14"
        },
        {
            name: "Daniel",
            whyRead: "Daniel demonstrates faithfulness in a hostile culture and God's sovereignty over history. Modern Christians learn about standing firm for God, trusting God in trials, and that God controls the course of history. It reveals God's ultimate victory and the coming kingdom of Christ.",
            subjects: [
                { name: "Faithfulness Under Pressure", verses: "1:8-16, 3:1-30, 6:1-28" },
                { name: "God's Sovereignty", verses: "2:20-23, 4:34-37" },
                { name: "Prophecy and History", verses: "2:31-45, 7:1-28" },
                { name: "Prayer", verses: "6:10, 9:1-23" }
            ],
            historicalNarrative: "Daniel covers approximately 605-536 BC, spanning from Daniel's exile as a youth through the Babylonian and early Persian periods. It records Daniel's service in foreign courts, his faithfulness to God, and prophetic visions revealing God's plan for history and the coming kingdom.",
            historicalVerses: "1:1-7, 5:30-31, 6:28, 9:1-2",
            archaeologicalEvidence: "Archaeological evidence strongly supports Daniel: confirmation of Babylonian and Persian kings mentioned; the Nabonidus Chronicle; confirmation of Belshazzar's existence; evidence of the historical periods and events described; alignment with extra-biblical sources.",
            mainTheme: "Daniel reveals that God is sovereign over all history and nations. Through Daniel's faithfulness and God's deliverance, it demonstrates that those who trust God will be vindicated. The book emphasizes God's ultimate victory and the establishment of His eternal kingdom through the Son of Man.",
            themeVerses: "2:20-21, 6:10, 7:13-14"
        }
    ],
    minorProphets: [
        {
            name: "Hosea",
            whyRead: "Hosea reveals God's faithful love despite His people's unfaithfulness. Modern Christians learn about God's persistent love, the pain of spiritual adultery, and God's desire to restore. It demonstrates that God's love is not based on our performance but on His character.",
            subjects: [
                { name: "God's Faithful Love", verses: "3:1-5, 11:1-11" },
                { name: "Spiritual Adultery", verses: "1:2, 4:1-19" },
                { name: "Restoration", verses: "14:1-9" }
            ],
            historicalNarrative: "Hosea prophesied from approximately 755-715 BC during the final years of the northern kingdom of Israel. He used his own marriage to an unfaithful wife as a living illustration of Israel's relationship with God, prophesying before the fall of Samaria in 722 BC.",
            historicalVerses: "1:1, 7:11, 13:16",
            archaeologicalEvidence: "Archaeological evidence supports Hosea: confirmation of the period and kings mentioned; evidence of Israel's political instability; confirmation of Assyrian threat and eventual conquest; alignment with historical events of the period.",
            mainTheme: "Hosea demonstrates God's faithful, covenant love that persists despite His people's unfaithfulness. Through the prophet's marriage, it reveals the pain of spiritual adultery and God's desire to restore. The book emphasizes that God's love is not conditional but flows from His character.",
            themeVerses: "2:19-20, 6:6, 11:8-9, 14:4"
        },
        {
            name: "Joel",
            whyRead: "Joel teaches about the Day of the Lord and the importance of repentance. Modern Christians learn that God responds to genuine repentance, that the Holy Spirit is available to all, and about God's ultimate judgment and restoration. It emphasizes turning to God before it's too late.",
            subjects: [
                { name: "The Day of the Lord", verses: "1:15, 2:1-11, 3:14" },
                { name: "Repentance", verses: "2:12-17" },
                { name: "The Holy Spirit", verses: "2:28-32" }
            ],
            historicalNarrative: "Joel likely prophesied around 835-800 BC in Judah, though dating is debated. The book uses a locust plague as a backdrop to warn about the coming Day of the Lord, calling for repentance and promising the outpouring of the Spirit.",
            historicalVerses: "1:1, 2:1, 3:1",
            archaeologicalEvidence: "Archaeological evidence supports Joel: confirmation of locust plagues in the region; evidence of the historical period; confirmation of the book's setting and context; alignment with prophetic traditions.",
            mainTheme: "Joel emphasizes the urgency of repentance before the Day of the Lord. Through the locust plague, it warns of coming judgment but also promises restoration and the outpouring of the Spirit. The book points forward to Pentecost and God's ultimate restoration.",
            themeVerses: "2:12-13, 2:28-29, 3:16"
        },
        {
            name: "Amos",
            whyRead: "Amos reveals God's concern for social justice and the poor. Modern Christians learn that God cares about how we treat others, that religious activity without justice is meaningless, and that privilege brings responsibility. It demonstrates that God holds all nations accountable.",
            subjects: [
                { name: "Social Justice", verses: "2:6-8, 5:11-15, 8:4-6" },
                { name: "True Worship", verses: "5:21-24" },
                { name: "God's Judgment", verses: "1:1-2:16" }
            ],
            historicalNarrative: "Amos prophesied around 760-750 BC during the reign of Jeroboam II in Israel. A shepherd and fig farmer from Judah, he was called to prophesy against the northern kingdom, condemning their social injustice and false worship despite outward prosperity.",
            historicalVerses: "1:1, 7:10-17",
            archaeologicalEvidence: "Archaeological evidence supports Amos: confirmation of the period of prosperity under Jeroboam II; evidence of social stratification and injustice; confirmation of the historical context; alignment with the period's economic and social conditions.",
            mainTheme: "Amos emphasizes that God requires justice, not just religious ritual. Through condemnation of social injustice, it reveals that God cares deeply about how the powerful treat the vulnerable. The book demonstrates that true worship must be accompanied by righteous living and justice.",
            themeVerses: "5:24, 7:14-15, 9:11-15"
        },
        {
            name: "Obadiah",
            whyRead: "Obadiah shows that God will judge those who harm His people. Modern Christians learn that God defends His own, that pride leads to destruction, and that God's justice will ultimately prevail. It demonstrates that no one can escape God's judgment.",
            subjects: [
                { name: "God's Judgment on Edom", verses: "1:1-14" },
                { name: "Pride and Destruction", verses: "1:3-4" },
                { name: "God's Justice", verses: "1:15-21" }
            ],
            historicalNarrative: "Obadiah likely prophesied around 586-585 BC, shortly after Jerusalem's fall. The book addresses Edom's betrayal of Judah during the Babylonian invasion, promising God's judgment on Edom and restoration for God's people.",
            historicalVerses: "1:1, 1:10-14",
            archaeologicalEvidence: "Archaeological evidence supports Obadiah: confirmation of Edomite kingdom and their relationship with Judah; evidence of the period and events; confirmation of the historical context; alignment with other prophetic accounts.",
            mainTheme: "Obadiah demonstrates that God will judge those who harm His people. Through Edom's condemnation, it reveals that pride and betrayal will not go unpunished. The book emphasizes God's justice and His commitment to restore His people.",
            themeVerses: "1:3-4, 1:15, 1:21"
        },
        {
            name: "Jonah",
            whyRead: "Jonah reveals God's compassion for all people, including our enemies. Modern Christians learn that God's love extends beyond our comfort zones, that we cannot run from God's call, and about the importance of obedience. It demonstrates God's heart for the nations.",
            subjects: [
                { name: "God's Compassion", verses: "3:10-4:11" },
                { name: "Obedience", verses: "1:1-3, 3:1-3" },
                { name: "Repentance", verses: "3:5-10" }
            ],
            historicalNarrative: "Jonah likely prophesied around 785-760 BC during Jeroboam II's reign. The book tells of Jonah's attempt to flee from God's call to preach to Nineveh, his time in the great fish, and his struggle with God's compassion for Israel's enemies.",
            historicalVerses: "1:1-3, 3:1-10, 4:1-11",
            archaeologicalEvidence: "Archaeological evidence supports Jonah: confirmation of Nineveh as a major Assyrian city; evidence of the historical period; confirmation of the book's setting; alignment with known Assyrian history and geography.",
            mainTheme: "Jonah reveals God's compassion for all people, including those we consider enemies. Through Jonah's resistance and God's persistence, it demonstrates that God's love extends beyond our prejudices. The book emphasizes that God desires all people to repent and experience His mercy.",
            themeVerses: "2:9, 3:10, 4:2, 4:11"
        },
        {
            name: "Micah",
            whyRead: "Micah balances judgment with hope, showing God's justice and mercy. Modern Christians learn about God's requirements (justice, mercy, humility), that God disciplines but also restores, and about the coming Messiah. It demonstrates that true religion involves both worship and justice.",
            subjects: [
                { name: "God's Requirements", verses: "6:6-8" },
                { name: "Social Injustice", verses: "2:1-11, 3:1-12" },
                { name: "Messianic Hope", verses: "5:2-5" },
                { name: "Restoration", verses: "7:18-20" }
            ],
            historicalNarrative: "Micah prophesied from approximately 735-700 BC, contemporary with Isaiah and Hosea. He ministered to both Israel and Judah, condemning social injustice and false worship while promising future restoration through the coming Messiah from Bethlehem.",
            historicalVerses: "1:1, 5:2, 6:1-8",
            archaeologicalEvidence: "Archaeological evidence supports Micah: confirmation of the period and kings mentioned; evidence of social conditions described; confirmation of the historical context; alignment with other prophetic accounts of the period.",
            mainTheme: "Micah emphasizes that God requires justice, mercy, and humility. Through judgment and hope, it reveals that God is both just and merciful. The book points to the coming Messiah who would bring true peace and restoration, demonstrating God's faithfulness to His promises.",
            themeVerses: "6:8, 5:2, 7:18-19"
        },
        {
            name: "Nahum",
            whyRead: "Nahum shows that God will ultimately judge evil and bring justice. Modern Christians learn that God is patient but will not ignore wickedness forever, that oppressors will be held accountable, and that God is a refuge for those who trust Him. It demonstrates God's justice and power.",
            subjects: [
                { name: "God's Judgment", verses: "1:2-8" },
                { name: "Justice for Oppressors", verses: "2:1-13, 3:1-19" },
                { name: "God as Refuge", verses: "1:7" }
            ],
            historicalNarrative: "Nahum prophesied around 663-612 BC, likely after the fall of Thebes (663 BC) and before Nineveh's fall (612 BC). The book announces God's judgment on Nineveh, the capital of the cruel Assyrian empire, promising deliverance for Judah.",
            historicalVerses: "1:1, 2:1, 3:1",
            archaeologicalEvidence: "Archaeological evidence strongly supports Nahum: confirmation of Nineveh's fall in 612 BC; evidence of Assyrian cruelty and oppression; confirmation of the historical period; alignment with Assyrian and Babylonian records.",
            mainTheme: "Nahum demonstrates that God will ultimately judge evil and bring justice. Through Nineveh's condemnation, it reveals that oppressors will be held accountable. The book emphasizes God's power, justice, and His role as a refuge for those who trust Him.",
            themeVerses: "1:2-3, 1:7, 1:15"
        },
        {
            name: "Habakkuk",
            whyRead: "Habakkuk addresses the problem of evil and God's apparent silence. Modern Christians learn to bring hard questions to God, that God's timing is perfect, and that the righteous live by faith. It demonstrates that we can trust God even when we don't understand His ways.",
            subjects: [
                { name: "Faith in Difficult Times", verses: "2:4, 3:17-19" },
                { name: "God's Sovereignty", verses: "1:5-11, 2:2-20" },
                { name: "Prayer and Questions", verses: "1:1-4, 2:1" }
            ],
            historicalNarrative: "Habakkuk likely prophesied around 609-605 BC, during the rise of Babylon. The book records a dialogue between the prophet and God, as Habakkuk questions why God allows evil and seems inactive, and God responds with assurance of His sovereignty and justice.",
            historicalVerses: "1:1, 1:5-6, 3:1",
            archaeologicalEvidence: "Archaeological evidence supports Habakkuk: confirmation of Babylonian rise and threat; evidence of the historical period; confirmation of the book's context; alignment with the period's political situation.",
            mainTheme: "Habakkuk reveals that the righteous live by faith, trusting God even when circumstances are difficult. Through the prophet's questions and God's responses, it demonstrates that God is sovereign and just, even when His ways are mysterious. The book emphasizes faith over understanding.",
            themeVerses: "2:4, 2:20, 3:17-19"
        },
        {
            name: "Zephaniah",
            whyRead: "Zephaniah warns of the Day of the Lord while offering hope. Modern Christians learn about the seriousness of sin, the importance of seeking God, and that God delights in those who trust Him. It demonstrates that judgment is coming but restoration is promised for the faithful.",
            subjects: [
                { name: "The Day of the Lord", verses: "1:7-18" },
                { name: "Seek the Lord", verses: "2:1-3" },
                { name: "God's Joy Over His People", verses: "3:14-20" }
            ],
            historicalNarrative: "Zephaniah prophesied around 640-609 BC, likely during Josiah's early reign. The book warns of the coming Day of the Lord, calls for repentance, and promises restoration for those who seek God, providing both warning and hope.",
            historicalVerses: "1:1, 1:7, 3:14-20",
            archaeologicalEvidence: "Archaeological evidence supports Zephaniah: confirmation of Josiah's reign and reforms; evidence of the historical period; confirmation of the book's context; alignment with the period's religious and political situation.",
            mainTheme: "Zephaniah emphasizes the urgency of seeking God before the Day of the Lord. Through warnings of judgment and promises of restoration, it reveals that God delights in those who trust Him. The book demonstrates that God's judgment is certain but so is His restoration for the faithful.",
            themeVerses: "2:3, 3:17, 3:20"
        },
        {
            name: "Haggai",
            whyRead: "Haggai challenges misplaced priorities and calls for putting God first. Modern Christians learn about the importance of prioritizing God's work, that God's presence is more valuable than material things, and about God's promise to bless obedience. It demonstrates the need to rebuild what matters most.",
            subjects: [
                { name: "Priorities", verses: "1:1-11" },
                { name: "God's Presence", verses: "2:1-9" },
                { name: "Obedience and Blessing", verses: "2:10-19" }
            ],
            historicalNarrative: "Haggai prophesied in 520 BC, during the second year of Darius I, encouraging the returned exiles to rebuild the temple. The people had rebuilt their own houses but neglected God's house, and Haggai called them to correct their priorities.",
            historicalVerses: "1:1, 1:4, 2:1, 2:20",
            archaeologicalEvidence: "Archaeological evidence strongly supports Haggai: confirmation of Darius I's reign; evidence of the temple rebuilding period; confirmation of the historical context; alignment with Ezra's account and archaeological findings.",
            mainTheme: "Haggai emphasizes the importance of putting God first and prioritizing His work. Through the call to rebuild the temple, it reveals that God's presence is more valuable than material prosperity. The book demonstrates that obedience brings blessing and that God is with His people.",
            themeVerses: "1:8, 2:4-5, 2:19"
        },
        {
            name: "Zechariah",
            whyRead: "Zechariah provides hope through visions and Messianic prophecies. Modern Christians learn about God's plans for restoration, the coming Messiah, and that God's Spirit enables His people. It demonstrates that God's purposes will be fulfilled and points extensively to Christ.",
            subjects: [
                { name: "Visions of Restoration", verses: "1:1-6:15" },
                { name: "Messianic Prophecy", verses: "9:9-10, 12:10, 13:7" },
                { name: "The Holy Spirit", verses: "4:6, 12:10" },
                { name: "God's Ultimate Victory", verses: "14:1-21" }
            ],
            historicalNarrative: "Zechariah prophesied from 520-518 BC, contemporary with Haggai, encouraging the returned exiles during temple rebuilding. The book contains visions, symbolic acts, and prophecies about both immediate restoration and future Messianic fulfillment.",
            historicalVerses: "1:1, 1:7, 7:1, 9:9",
            archaeologicalEvidence: "Archaeological evidence strongly supports Zechariah: confirmation of the temple rebuilding period; evidence of the historical context; confirmation of the period and events; alignment with Haggai and Ezra's accounts.",
            mainTheme: "Zechariah emphasizes God's plan for restoration and the coming Messiah. Through visions and prophecies, it reveals that God's Spirit enables His people and that His purposes will be fulfilled. The book extensively points to Christ, the coming King and Shepherd who would be pierced for His people.",
            themeVerses: "4:6, 9:9, 12:10, 13:7"
        },
        {
            name: "Malachi",
            whyRead: "Malachi addresses spiritual complacency and calls for wholehearted devotion. Modern Christians learn about giving God our best, the importance of faithfulness in relationships, and that God keeps His promises. It demonstrates that half-hearted religion is unacceptable to God.",
            subjects: [
                { name: "Giving God Our Best", verses: "1:6-14" },
                { name: "Faithfulness", verses: "2:10-16, 3:6-12" },
                { name: "The Coming Messenger", verses: "3:1-4, 4:5-6" }
            ],
            historicalNarrative: "Malachi likely prophesied around 430-400 BC, after the temple was rebuilt, addressing the spiritual complacency of the post-exilic community. The people were going through religious motions but their hearts were far from God, and Malachi called them to genuine devotion.",
            historicalVerses: "1:1, 3:1, 4:5-6",
            archaeologicalEvidence: "Archaeological evidence supports Malachi: confirmation of the post-exilic period; evidence of the temple's existence; confirmation of the historical context; alignment with the period's religious and social conditions.",
            mainTheme: "Malachi emphasizes that God deserves our best, not leftovers. Through addressing various forms of unfaithfulness, it reveals that God keeps His promises and will send His messenger. The book calls for wholehearted devotion and points forward to John the Baptist and Christ.",
            themeVerses: "1:11, 3:1, 3:10, 4:2"
        }
    ],
    gospels: [
        {
            name: "Matthew",
            whyRead: "Matthew presents Jesus as the promised Messiah and King, showing how He fulfills Old Testament prophecies. Modern Christians learn about the kingdom of heaven, Jesus' authority, and what it means to follow Christ. It demonstrates that Jesus is the fulfillment of God's covenant promises and the rightful King.",
            subjects: [
                { name: "Jesus as Messiah and King", verses: "1:1-17, 2:1-12, 21:1-11" },
                { name: "The Kingdom of Heaven", verses: "5:3-12, 13:1-52, 25:1-46" },
                { name: "The Sermon on the Mount", verses: "5:1-7:29" },
                { name: "Discipleship and Following Christ", verses: "4:18-22, 16:24-28, 28:16-20" },
                { name: "Fulfillment of Prophecy", verses: "1:22-23, 2:5-6, 4:14-16, 21:4-5" },
                { name: "Jesus' Authority", verses: "7:28-29, 9:1-8, 28:18" },
                { name: "The Great Commission", verses: "28:16-20" }
            ],
            historicalNarrative: "Matthew was written around AD 80-90, likely by the apostle Matthew (Levi), a tax collector called by Jesus. The Gospel presents Jesus' life, ministry, death, and resurrection, emphasizing His fulfillment of Old Testament prophecies and His role as the promised Messiah and King of the Jews.",
            historicalVerses: "1:1, 4:18-22, 9:9, 27:1-28:20",
            archaeologicalEvidence: "Archaeological evidence strongly supports Matthew: confirmation of first-century Palestine; evidence of Jewish customs and practices; confirmation of places mentioned (Bethlehem, Nazareth, Jerusalem, etc.); the Gospel's historical framework aligns with known first-century context; early manuscript evidence.",
            mainTheme: "Matthew reveals Jesus as the promised Messiah, the Son of David and Son of God, who fulfills all Old Testament prophecies. Through His teachings, miracles, death, and resurrection, it demonstrates that Jesus is the King who establishes the kingdom of heaven. The book calls all people to follow this King and make disciples of all nations.",
            themeVerses: "1:1, 16:16, 28:18-20"
        },
        {
            name: "Mark",
            whyRead: "Mark presents Jesus as the Servant who came to serve and give His life. Modern Christians learn about the cost of discipleship, Jesus' power and authority, and the urgency of the gospel. It demonstrates that following Jesus requires self-denial and that true greatness comes through service.",
            subjects: [
                { name: "Jesus as Servant", verses: "10:45" },
                { name: "The Cost of Discipleship", verses: "8:34-38" },
                { name: "Jesus' Power and Authority", verses: "1:21-28, 4:35-41, 5:1-43" },
                { name: "The Gospel", verses: "1:1, 8:35, 10:29-30" },
                { name: "Faith", verses: "5:34, 9:23, 11:22-24" },
                { name: "Service and Greatness", verses: "9:33-37, 10:42-45" },
                { name: "The Cross", verses: "8:31, 10:33-34, 15:1-39" }
            ],
            historicalNarrative: "Mark was written around AD 65-70, likely by John Mark, based on Peter's eyewitness testimony. The Gospel presents a fast-paced account of Jesus' ministry, emphasizing His actions and authority. It was likely written for Roman Christians, showing Jesus as the powerful Son of God who serves.",
            historicalVerses: "1:1, 1:9-11, 15:1-39, 16:1-8",
            archaeologicalEvidence: "Archaeological evidence strongly supports Mark: confirmation of first-century Palestine and Roman context; evidence of places and customs mentioned; confirmation of the historical framework; early manuscript evidence; alignment with known first-century events and locations.",
            mainTheme: "Mark reveals Jesus as the powerful Son of God who came to serve and give His life as a ransom. Through His ministry, death, and resurrection, it demonstrates that true discipleship requires taking up one's cross. The book emphasizes the urgency of the gospel and that following Jesus means serving others.",
            themeVerses: "1:1, 8:34, 10:45, 16:6"
        },
        {
            name: "Luke",
            whyRead: "Luke presents Jesus as the perfect Man and Savior of all people. Modern Christians learn about God's heart for the marginalized, the importance of prayer, the work of the Holy Spirit, and that salvation is for everyone. It demonstrates Jesus' compassion and the inclusive nature of the gospel.",
            subjects: [
                { name: "Jesus as Savior", verses: "2:11, 19:10" },
                { name: "God's Heart for the Marginalized", verses: "4:18-19, 7:36-50, 15:1-32" },
                { name: "Prayer", verses: "3:21, 6:12, 11:1-13, 22:39-46" },
                { name: "The Holy Spirit", verses: "1:35, 3:22, 4:1, 4:14" },
                { name: "Salvation for All", verses: "2:30-32, 3:6, 24:47" },
                { name: "Joy and Rejoicing", verses: "1:46-55, 2:10, 15:6-7, 24:52" },
                { name: "The Parables", verses: "10:25-37, 15:1-32, 16:19-31, 18:9-14" }
            ],
            historicalNarrative: "Luke was written around AD 80-85 by Luke, a physician and companion of Paul. The Gospel provides a carefully researched, orderly account of Jesus' life, emphasizing His humanity, compassion, and universal appeal. It includes unique material about Jesus' birth, childhood, and parables.",
            historicalVerses: "1:1-4, 2:1-20, 23:1-24:53",
            archaeologicalEvidence: "Archaeological evidence strongly supports Luke: confirmation of historical details (census, rulers, places); evidence of first-century medical knowledge; confirmation of customs and practices; the Gospel's historical accuracy has been validated by archaeology; early manuscript evidence.",
            mainTheme: "Luke reveals Jesus as the perfect Man and Savior who came to seek and save the lost. Through His life, teachings, death, and resurrection, it demonstrates God's heart for all people, especially the marginalized. The book emphasizes that salvation is available to everyone through faith in Christ.",
            themeVerses: "2:11, 4:18-19, 19:10, 24:46-47"
        },
        {
            name: "John",
            whyRead: "John presents Jesus as the eternal Son of God and the only way to the Father. Modern Christians learn about eternal life, the new birth, abiding in Christ, and the deity of Jesus. It demonstrates that faith in Christ brings life and that Jesus is the revelation of God the Father.",
            subjects: [
                { name: "Jesus as God", verses: "1:1-18, 8:58, 10:30, 20:28" },
                { name: "Eternal Life", verses: "3:16, 10:28, 17:3" },
                { name: "The New Birth", verses: "3:1-21" },
                { name: "Abiding in Christ", verses: "15:1-17" },
                { name: "The Holy Spirit", verses: "14:16-17, 16:7-15" },
                { name: "Belief and Faith", verses: "1:12, 3:16, 20:30-31" },
                { name: "The 'I Am' Statements", verses: "6:35, 8:12, 10:11, 11:25, 14:6, 15:1" },
                { name: "Love and Obedience", verses: "13:34-35, 14:15, 15:12-14" }
            ],
            historicalNarrative: "John was written around AD 85-95 by the apostle John, the beloved disciple. The Gospel presents a theological and reflective account of Jesus' ministry, focusing on His deity, signs, and discourses. It includes unique material not found in the Synoptic Gospels, emphasizing Jesus' identity and mission.",
            historicalVerses: "1:1-18, 19:1-20:31, 21:1-25",
            archaeologicalEvidence: "Archaeological evidence strongly supports John: confirmation of places mentioned (Pool of Bethesda, Pool of Siloam, etc.); evidence of first-century Jerusalem; confirmation of customs and festivals; the Gospel's historical details validated by archaeology; early manuscript evidence.",
            mainTheme: "John reveals Jesus as the eternal Word made flesh, the Son of God who reveals the Father. Through His signs, teachings, death, and resurrection, it demonstrates that eternal life comes through faith in Him. The book emphasizes that Jesus is the only way to the Father and calls people to believe and have life in His name.",
            themeVerses: "1:1, 3:16, 14:6, 20:30-31"
        }
    ],
    acts: [
        {
            name: "Acts",
            whyRead: "Acts shows the birth and growth of the early church through the power of the Holy Spirit. Modern Christians learn about the Holy Spirit's work, the spread of the gospel, the importance of prayer and community, and how God uses ordinary people to accomplish extraordinary things. It demonstrates that the church is God's instrument for reaching the world.",
            subjects: [
                { name: "The Holy Spirit", verses: "1:8, 2:1-4, 4:31, 8:14-17, 10:44-48, 19:1-7" },
                { name: "The Spread of the Gospel", verses: "1:8, 8:1-40, 13:1-14:28, 16:1-18:22" },
                { name: "Prayer", verses: "1:14, 2:42, 4:23-31, 12:5, 16:25" },
                { name: "Community and Fellowship", verses: "2:42-47, 4:32-37, 6:1-7" },
                { name: "Persecution and Suffering", verses: "4:1-22, 5:17-42, 7:54-8:3, 12:1-19" },
                { name: "Missions and Evangelism", verses: "8:26-40, 10:1-48, 16:11-15, 17:16-34" },
                { name: "The Church", verses: "2:42-47, 11:19-26, 13:1-3, 15:1-35" },
                { name: "Paul's Ministry", verses: "9:1-31, 13:1-28:31" }
            ],
            historicalNarrative: "Acts was written around AD 80-85 by Luke, continuing his Gospel account. It covers approximately AD 30-62, recording the early church's birth at Pentecost, its growth in Jerusalem, expansion to Judea, Samaria, and the Gentile world, and Paul's missionary journeys and imprisonment in Rome.",
            historicalVerses: "1:1-11, 2:1-47, 9:1-19, 28:16-31",
            archaeologicalEvidence: "Archaeological evidence strongly supports Acts: confirmation of places, rulers, and events mentioned; the Gallio Inscription confirms Acts 18; evidence of first-century Roman practices; confirmation of historical details; the book's accuracy validated by extensive archaeological findings.",
            mainTheme: "Acts reveals that the church is empowered by the Holy Spirit to spread the gospel to all people. Through the apostles' ministry and the church's growth, it demonstrates that God works through His people to accomplish His purposes. The book emphasizes that the gospel is for everyone and that the church is God's instrument for reaching the world.",
            themeVerses: "1:8, 2:42-47, 4:12, 28:30-31"
        }
    ],
    epistlesPaul: [
        {
            name: "Romans",
            whyRead: "Romans is Paul's masterpiece on the gospel, explaining how God saves sinners through faith in Christ. Modern Christians learn about justification by faith, God's righteousness, the role of the law, and how to live in the Spirit. It provides the theological foundation for the Christian faith.",
            subjects: [
                { name: "The Gospel", verses: "1:16-17, 3:21-26" },
                { name: "Justification by Faith", verses: "3:21-5:21" },
                { name: "Sin and Salvation", verses: "1:18-3:20, 5:12-21" },
                { name: "The Law", verses: "3:19-31, 7:1-25" },
                { name: "Life in the Spirit", verses: "8:1-39" },
                { name: "God's Sovereignty", verses: "9:1-11:36" },
                { name: "Christian Living", verses: "12:1-15:13" },
                { name: "God's Righteousness", verses: "1:17, 3:21-26, 10:3" }
            ],
            historicalNarrative: "Romans was written around AD 57 by Paul, likely from Corinth, before his journey to Jerusalem. It was addressed to the church in Rome, which Paul had not yet visited. The letter provides a comprehensive explanation of the gospel and addresses both Jewish and Gentile believers.",
            historicalVerses: "1:1-7, 15:22-29, 16:1-27",
            archaeologicalEvidence: "Archaeological evidence supports Romans: confirmation of first-century Rome and its Christian community; evidence of the letter's recipients and context; confirmation of historical details; early manuscript evidence; alignment with known first-century Roman context.",
            mainTheme: "Romans reveals that the gospel is the power of God for salvation to everyone who believes. Through explaining justification by faith, it demonstrates that both Jews and Gentiles are saved the same way - through faith in Christ. The book emphasizes God's righteousness, grace, and the transformed life that results from the gospel.",
            themeVerses: "1:16-17, 3:23-24, 8:1, 12:1-2"
        },
        {
            name: "1 Corinthians",
            whyRead: "1 Corinthians addresses practical issues in the church with gospel-centered solutions. Modern Christians learn about unity, love, spiritual gifts, sexual purity, marriage, and the resurrection. It demonstrates how the gospel applies to everyday life and relationships in the church.",
            subjects: [
                { name: "Unity in the Church", verses: "1:10-17, 3:1-23" },
                { name: "Love", verses: "13:1-13" },
                { name: "Spiritual Gifts", verses: "12:1-31, 14:1-40" },
                { name: "Sexual Purity", verses: "5:1-13, 6:12-20" },
                { name: "Marriage", verses: "7:1-40" },
                { name: "Christian Liberty", verses: "8:1-13, 10:23-33" },
                { name: "The Lord's Supper", verses: "11:17-34" },
                { name: "The Resurrection", verses: "15:1-58" }
            ],
            historicalNarrative: "1 Corinthians was written around AD 55 by Paul from Ephesus, addressing problems in the Corinthian church. The letter responds to reports of division, immorality, lawsuits, questions about marriage, food offered to idols, worship practices, and confusion about the resurrection.",
            historicalVerses: "1:1-2, 5:1, 7:1, 15:1-2",
            archaeologicalEvidence: "Archaeological evidence strongly supports 1 Corinthians: confirmation of Corinth as a major city; evidence of the temple of Aphrodite and pagan practices; confirmation of the historical context; the letter's details validated by archaeology; early manuscript evidence.",
            mainTheme: "1 Corinthians emphasizes that the gospel transforms how we live, especially in relationships. Through addressing various church problems, it demonstrates that love, unity, and holiness should characterize God's people. The book shows that the resurrection of Christ is central to Christian hope and living.",
            themeVerses: "1:10, 13:13, 15:3-4, 15:58"
        },
        {
            name: "2 Corinthians",
            whyRead: "2 Corinthians reveals Paul's heart for ministry and the cost of following Christ. Modern Christians learn about suffering and comfort, generosity, authentic ministry, and God's power in weakness. It demonstrates that true ministry comes from God and that His grace is sufficient.",
            subjects: [
                { name: "Suffering and Comfort", verses: "1:3-11" },
                { name: "Generosity and Giving", verses: "8:1-9:15" },
                { name: "Authentic Ministry", verses: "2:14-6:13" },
                { name: "God's Power in Weakness", verses: "12:1-10" },
                { name: "Reconciliation", verses: "5:17-21" },
                { name: "The New Covenant", verses: "3:1-18" },
                { name: "Paul's Defense", verses: "10:1-13:10" }
            ],
            historicalNarrative: "2 Corinthians was written around AD 56 by Paul, likely from Macedonia, after a painful visit to Corinth and a severe letter. The letter defends Paul's apostleship, addresses false teachers, encourages reconciliation, and urges completion of the collection for Jerusalem believers.",
            historicalVerses: "1:1-2, 2:1-4, 7:5-16, 13:1-14",
            archaeologicalEvidence: "Archaeological evidence supports 2 Corinthians: confirmation of the historical context and relationship with 1 Corinthians; evidence of the period and locations; confirmation of the letter's background; alignment with known first-century context.",
            mainTheme: "2 Corinthians reveals that authentic ministry flows from God's power, not human strength. Through Paul's defense and teaching, it demonstrates that suffering and weakness are opportunities for God's power to be displayed. The book emphasizes reconciliation, generosity, and that God's grace is sufficient for every need.",
            themeVerses: "3:18, 5:17, 5:20, 12:9"
        },
        {
            name: "Galatians",
            whyRead: "Galatians defends the gospel of grace against legalism. Modern Christians learn that salvation is by faith alone, that we are free in Christ, and how to walk in the Spirit. It demonstrates that adding works to the gospel undermines Christ's finished work and that true freedom comes through the Spirit.",
            subjects: [
                { name: "Justification by Faith", verses: "2:15-21, 3:1-14" },
                { name: "Freedom in Christ", verses: "5:1, 5:13" },
                { name: "The Law and Grace", verses: "2:16, 3:10-14, 3:23-25" },
                { name: "Walking in the Spirit", verses: "5:16-26" },
                { name: "The Fruit of the Spirit", verses: "5:22-23" },
                { name: "Sonship and Adoption", verses: "3:26-4:7" },
                { name: "Paul's Authority", verses: "1:1-2:14" }
            ],
            historicalNarrative: "Galatians was written around AD 48-49 by Paul, likely from Antioch, to churches in Galatia. The letter addresses false teachers who were requiring Gentile believers to follow Jewish law, particularly circumcision. Paul defends the gospel of grace and his apostolic authority.",
            historicalVerses: "1:1-2, 2:1-10, 3:1-5",
            archaeologicalEvidence: "Archaeological evidence supports Galatians: confirmation of Galatian region and cities; evidence of the period and context; confirmation of the letter's historical setting; alignment with Acts and other Pauline letters.",
            mainTheme: "Galatians emphasizes that salvation is by faith alone, not by works of the law. Through defending the gospel, it demonstrates that Christ has set believers free from the law's curse and power. The book shows that true Christian living comes through the Spirit, not legalistic rule-keeping.",
            themeVerses: "2:16, 3:11, 5:1, 5:22-23"
        },
        {
            name: "Ephesians",
            whyRead: "Ephesians reveals the believer's identity in Christ and God's plan for the church. Modern Christians learn about spiritual blessings, unity, marriage, parenting, spiritual warfare, and the church as Christ's body. It demonstrates that we are seated with Christ and called to walk worthy of our calling.",
            subjects: [
                { name: "Spiritual Blessings in Christ", verses: "1:3-14" },
                { name: "Unity", verses: "2:11-22, 4:1-16" },
                { name: "Marriage", verses: "5:22-33" },
                { name: "Parenting and Children", verses: "6:1-4" },
                { name: "Spiritual Warfare", verses: "6:10-20" },
                { name: "The Church", verses: "1:22-23, 2:19-22, 4:11-16" },
                { name: "Walking in Love", verses: "5:1-2, 5:15-21" },
                { name: "God's Eternal Plan", verses: "1:3-14, 3:1-13" }
            ],
            historicalNarrative: "Ephesians was written around AD 60-62 by Paul during his first Roman imprisonment. The letter was likely a circular letter to churches in Asia Minor, explaining the believer's position in Christ and how that should affect daily living. It emphasizes unity between Jewish and Gentile believers.",
            historicalVerses: "1:1-2, 3:1, 4:1, 6:20-24",
            archaeologicalEvidence: "Archaeological evidence strongly supports Ephesians: confirmation of Ephesus as a major city; evidence of the temple of Artemis; confirmation of the historical period; the letter's context validated by archaeology; early manuscript evidence.",
            mainTheme: "Ephesians reveals that believers are blessed with every spiritual blessing in Christ and are part of God's eternal plan. Through explaining our identity and calling, it demonstrates that the church is God's masterpiece, called to unity and good works. The book emphasizes walking worthy of our calling in love, light, and wisdom.",
            themeVerses: "1:3, 2:8-10, 4:1, 6:10"
        },
        {
            name: "Philippians",
            whyRead: "Philippians teaches about joy in all circumstances through Christ. Modern Christians learn about finding joy in suffering, humility, contentment, and pressing toward the goal. It demonstrates that true joy comes from knowing Christ and that He is worth everything.",
            subjects: [
                { name: "Joy", verses: "1:18, 2:17-18, 3:1, 4:4" },
                { name: "Humility", verses: "2:1-11" },
                { name: "Contentment", verses: "4:10-13" },
                { name: "Pressing Toward the Goal", verses: "3:12-14" },
                { name: "Partnership in the Gospel", verses: "1:3-7, 4:14-19" },
                { name: "The Mind of Christ", verses: "2:5-11" },
                { name: "Anxiety and Peace", verses: "4:6-9" }
            ],
            historicalNarrative: "Philippians was written around AD 61-62 by Paul during his first Roman imprisonment. The letter thanks the Philippian church for their partnership and gift, encourages them in the face of persecution, addresses some disunity, and expresses Paul's joy despite his circumstances.",
            historicalVerses: "1:1-2, 1:12-14, 4:10-20",
            archaeologicalEvidence: "Archaeological evidence supports Philippians: confirmation of Philippi as a Roman colony; evidence of the city's importance; confirmation of the historical period; the letter's context validated by archaeology; early manuscript evidence.",
            mainTheme: "Philippians emphasizes that true joy comes from knowing Christ, regardless of circumstances. Through Paul's example and teaching, it demonstrates that Christ is worth everything and that believers can find contentment and joy in Him. The book shows that the goal of life is to know Christ and be found in Him.",
            themeVerses: "1:21, 2:5-11, 3:8, 4:13"
        },
        {
            name: "Colossians",
            whyRead: "Colossians reveals the supremacy and sufficiency of Christ. Modern Christians learn that Christ is preeminent in all things, that we are complete in Him, and how to live in light of our identity. It demonstrates that no philosophy or tradition can add to what we have in Christ.",
            subjects: [
                { name: "The Supremacy of Christ", verses: "1:15-20" },
                { name: "Completeness in Christ", verses: "2:9-10" },
                { name: "False Teaching", verses: "2:8-23" },
                { name: "Putting on the New Self", verses: "3:1-17" },
                { name: "Relationships", verses: "3:18-4:1" },
                { name: "Prayer", verses: "4:2-4" },
                { name: "The Mystery of Christ", verses: "1:26-27, 2:2-3" }
            ],
            historicalNarrative: "Colossians was written around AD 60-62 by Paul during his first Roman imprisonment, likely sent with the same delegation as Ephesians and Philemon. The letter addresses false teaching that minimized Christ's deity and sufficiency, emphasizing Christ's preeminence and the believer's completeness in Him.",
            historicalVerses: "1:1-2, 1:15-20, 4:7-18",
            archaeologicalEvidence: "Archaeological evidence supports Colossians: confirmation of Colossae's location; evidence of the period and context; confirmation of the letter's historical setting; alignment with other Pauline letters; early manuscript evidence.",
            mainTheme: "Colossians emphasizes that Christ is supreme over all creation and that believers are complete in Him. Through addressing false teaching, it demonstrates that nothing can be added to what we have in Christ. The book shows that true Christian living flows from our identity in Christ and His indwelling life.",
            themeVerses: "1:15-17, 2:9-10, 3:1-3"
        },
        {
            name: "1 Thessalonians",
            whyRead: "1 Thessalonians encourages believers in their faith and addresses the return of Christ. Modern Christians learn about living to please God, the hope of Christ's return, and how to encourage one another. It demonstrates that the gospel transforms lives and that we should live in light of Christ's coming.",
            subjects: [
                { name: "The Gospel's Power", verses: "1:5-10" },
                { name: "Living to Please God", verses: "2:1-12, 4:1-12" },
                { name: "The Return of Christ", verses: "4:13-5:11" },
                { name: "Encouragement", verses: "2:11-12, 4:18, 5:11" },
                { name: "Work and Diligence", verses: "4:11-12" },
                { name: "Prayer", verses: "5:17, 5:25" }
            ],
            historicalNarrative: "1 Thessalonians was written around AD 51 by Paul from Corinth, making it one of his earliest letters. Paul had to leave Thessalonica quickly due to persecution, and this letter encourages the new believers, addresses questions about the return of Christ, and commends their faith and love.",
            historicalVerses: "1:1, 2:1-2, 3:1-6",
            archaeologicalEvidence: "Archaeological evidence supports 1 Thessalonians: confirmation of Thessalonica as a major city; evidence of the period and context; confirmation of the letter's historical setting; alignment with Acts; early manuscript evidence.",
            mainTheme: "1 Thessalonians emphasizes that the gospel produces transformed lives and that believers should live in light of Christ's return. Through encouragement and instruction, it demonstrates that faith, love, and hope should characterize God's people. The book shows that the return of Christ is a source of comfort and motivation for holy living.",
            themeVerses: "1:3, 4:13-18, 5:9-11"
        },
        {
            name: "2 Thessalonians",
            whyRead: "2 Thessalonians corrects misunderstandings about Christ's return and addresses idleness. Modern Christians learn about the Day of the Lord, the importance of working, and standing firm in the truth. It demonstrates that we should be ready for Christ's return but also responsible in the present.",
            subjects: [
                { name: "The Day of the Lord", verses: "2:1-12" },
                { name: "Standing Firm", verses: "2:15, 3:13" },
                { name: "Work and Responsibility", verses: "3:6-15" },
                { name: "Persecution", verses: "1:3-12" },
                { name: "Prayer", verses: "1:11-12, 3:1-2" }
            ],
            historicalNarrative: "2 Thessalonians was written around AD 51-52 by Paul, shortly after 1 Thessalonians, also from Corinth. The letter corrects false teaching that the Day of the Lord had already come, addresses idleness among some believers, and encourages perseverance in the face of persecution.",
            historicalVerses: "1:1-2, 2:1-2, 3:1-18",
            archaeologicalEvidence: "Archaeological evidence supports 2 Thessalonians: confirmation of the historical context; evidence of the period; confirmation of the letter's relationship with 1 Thessalonians; alignment with known first-century context.",
            mainTheme: "2 Thessalonians emphasizes that believers should stand firm in the truth and be responsible while waiting for Christ's return. Through correcting misunderstandings and addressing idleness, it demonstrates that the Day of the Lord is future and that believers should work and be productive. The book shows that God's justice will be revealed and that we should live accordingly.",
            themeVerses: "1:7-10, 2:15, 3:10"
        },
        {
            name: "1 Timothy",
            whyRead: "1 Timothy provides instruction for church leadership and godly living. Modern Christians learn about sound doctrine, qualifications for leaders, the role of men and women, and how to conduct oneself in God's household. It demonstrates that doctrine and conduct matter and that the church should be well-ordered.",
            subjects: [
                { name: "Sound Doctrine", verses: "1:3-11, 4:1-5, 6:3-5" },
                { name: "Church Leadership", verses: "3:1-13" },
                { name: "Men and Women in the Church", verses: "2:8-15" },
                { name: "Godliness", verses: "4:7-8, 6:6-11" },
                { name: "False Teaching", verses: "1:3-7, 4:1-5, 6:3-5" },
                { name: "The Good Fight", verses: "1:18-20, 6:12" },
                { name: "Prayer", verses: "2:1-8" }
            ],
            historicalNarrative: "1 Timothy was written around AD 62-64 by Paul, likely from Macedonia, to Timothy who was pastoring in Ephesus. The letter provides instruction for church order, addresses false teaching, and encourages Timothy in his ministry. This is one of Paul's pastoral letters.",
            historicalVerses: "1:1-2, 1:3, 6:20-21",
            archaeologicalEvidence: "Archaeological evidence supports 1 Timothy: confirmation of Ephesus and its context; evidence of the period; confirmation of the letter's historical setting; alignment with other Pauline letters; early manuscript evidence.",
            mainTheme: "1 Timothy emphasizes that the church should be characterized by sound doctrine and godly conduct. Through instruction on leadership and church order, it demonstrates that doctrine matters and that God's household should be well-managed. The book shows that godliness with contentment is great gain and that we should fight the good fight of faith.",
            themeVerses: "3:15, 4:12, 6:11-12"
        },
        {
            name: "2 Timothy",
            whyRead: "2 Timothy is Paul's final letter, written from prison, encouraging faithfulness to the end. Modern Christians learn about perseverance, handling God's Word correctly, finishing well, and passing the faith to the next generation. It demonstrates that following Christ may cost everything but is worth it.",
            subjects: [
                { name: "Perseverance", verses: "2:1-13, 4:1-8" },
                { name: "Handling God's Word", verses: "2:15, 3:14-17" },
                { name: "Finishing Well", verses: "4:6-8" },
                { name: "Passing the Faith", verses: "2:2, 3:14-15" },
                { name: "Suffering for the Gospel", verses: "1:8, 2:3, 3:10-12" },
                { name: "False Teachers", verses: "2:16-18, 3:1-9, 4:3-4" },
                { name: "The Scriptures", verses: "3:16-17" }
            ],
            historicalNarrative: "2 Timothy was written around AD 67 by Paul during his second Roman imprisonment, shortly before his execution. This is Paul's final letter, written to Timothy as a personal charge to remain faithful, handle Scripture correctly, and pass the faith to others. Paul knows his time is short.",
            historicalVerses: "1:1-2, 4:6-8, 4:9-22",
            archaeologicalEvidence: "Archaeological evidence supports 2 Timothy: confirmation of the period and context; evidence of Roman imprisonment practices; confirmation of the letter's historical setting; alignment with known first-century context.",
            mainTheme: "2 Timothy emphasizes finishing well and remaining faithful to the gospel. Through Paul's final charge, it demonstrates that following Christ may require everything but is worth it. The book shows that God's Word is sufficient and that we should pass the faith to the next generation, standing firm until the end.",
            themeVerses: "2:15, 3:16-17, 4:7-8"
        },
        {
            name: "Titus",
            whyRead: "Titus provides instruction for establishing healthy churches. Modern Christians learn about sound doctrine, godly living, qualifications for leaders, and how the gospel should transform communities. It demonstrates that good works flow from sound doctrine and that church leaders should be above reproach.",
            subjects: [
                { name: "Sound Doctrine", verses: "1:9, 2:1" },
                { name: "Godly Living", verses: "2:1-15" },
                { name: "Church Leadership", verses: "1:5-9" },
                { name: "Good Works", verses: "2:7, 2:14, 3:1, 3:8, 3:14" },
                { name: "False Teachers", verses: "1:10-16" },
                { name: "Grace and Salvation", verses: "2:11-14, 3:4-7" }
            ],
            historicalNarrative: "Titus was written around AD 63-65 by Paul, likely from Macedonia, to Titus who was ministering in Crete. The letter provides instruction for establishing church order, addressing false teaching, and ensuring that the gospel produces godly living. This is one of Paul's pastoral letters.",
            historicalVerses: "1:1-4, 1:5, 3:12-15",
            archaeologicalEvidence: "Archaeological evidence supports Titus: confirmation of Crete and its context; evidence of the period; confirmation of the letter's historical setting; alignment with other Pauline letters.",
            mainTheme: "Titus emphasizes that sound doctrine should produce godly living and good works. Through instruction on church order and Christian conduct, it demonstrates that the gospel transforms individuals and communities. The book shows that church leaders should be above reproach and that the grace of God teaches us to live godly lives.",
            themeVerses: "1:9, 2:11-14, 3:4-7"
        },
        {
            name: "Philemon",
            whyRead: "Philemon demonstrates the power of the gospel to transform relationships. Modern Christians learn about forgiveness, reconciliation, seeing others as brothers and sisters in Christ, and how the gospel breaks down social barriers. It shows that in Christ, relationships are transformed.",
            subjects: [
                { name: "Forgiveness", verses: "1:15-21" },
                { name: "Reconciliation", verses: "1:10-21" },
                { name: "Brotherhood in Christ", verses: "1:15-16" },
                { name: "Love and Partnership", verses: "1:4-7, 1:20-21" }
            ],
            historicalNarrative: "Philemon was written around AD 60-62 by Paul during his first Roman imprisonment, sent with Onesimus, a runaway slave who had become a Christian. The letter appeals to Philemon to receive Onesimus back as a brother in Christ, demonstrating how the gospel transforms relationships.",
            historicalVerses: "1:1-3, 1:10-21, 1:23-25",
            archaeologicalEvidence: "Archaeological evidence supports Philemon: confirmation of the period and context; evidence of Roman slavery practices; confirmation of the letter's historical setting; alignment with other Pauline letters.",
            mainTheme: "Philemon demonstrates that the gospel transforms relationships, breaking down social barriers. Through Paul's appeal for Onesimus, it reveals that in Christ, master and slave become brothers. The book emphasizes forgiveness, reconciliation, and that love should characterize relationships in the church.",
            themeVerses: "1:15-16, 1:20-21"
        }
    ],
    otherEpistles: [
        {
            name: "Hebrews",
            whyRead: "Hebrews reveals the superiority of Christ and the new covenant. Modern Christians learn that Jesus is better than angels, Moses, the priesthood, and the old covenant. It demonstrates the sufficiency of Christ's sacrifice and encourages perseverance in faith. It shows that we can approach God with confidence through Christ.",
            subjects: [
                { name: "The Superiority of Christ", verses: "1:1-4, 2:5-18" },
                { name: "Christ as High Priest", verses: "4:14-5:10, 7:1-28" },
                { name: "The New Covenant", verses: "8:1-13, 9:11-28" },
                { name: "Faith", verses: "11:1-40" },
                { name: "Perseverance", verses: "10:19-39, 12:1-13" },
                { name: "Warning Against Apostasy", verses: "2:1-4, 6:4-8, 10:26-31" },
                { name: "Access to God", verses: "4:14-16, 10:19-25" }
            ],
            historicalNarrative: "Hebrews was written around AD 64-68, author unknown, to Jewish Christians who were facing persecution and tempted to return to Judaism. The letter demonstrates Christ's superiority over the old covenant system and encourages believers to persevere in faith, showing that Christ is sufficient.",
            historicalVerses: "1:1-2, 2:1-4, 10:32-34, 13:22-25",
            archaeologicalEvidence: "Archaeological evidence supports Hebrews: confirmation of first-century Jewish-Christian context; evidence of the period; confirmation of the letter's historical setting; alignment with known first-century practices and beliefs.",
            mainTheme: "Hebrews emphasizes that Christ is superior to everything in the old covenant and that His sacrifice is sufficient for all time. Through demonstrating Christ's preeminence, it encourages believers to hold fast to their confession and approach God with confidence. The book shows that faith is essential and that we should run with endurance the race set before us.",
            themeVerses: "1:1-2, 4:14-16, 10:19-22, 12:1-2"
        },
        {
            name: "James",
            whyRead: "James provides practical wisdom for living out genuine faith. Modern Christians learn that faith without works is dead, how to handle trials, the power of the tongue, and the importance of caring for the poor. It demonstrates that true faith produces transformed living and that wisdom comes from God.",
            subjects: [
                { name: "Faith and Works", verses: "2:14-26" },
                { name: "Trials and Testing", verses: "1:2-18" },
                { name: "The Tongue", verses: "1:26, 3:1-12" },
                { name: "Wisdom", verses: "1:5-8, 3:13-18" },
                { name: "Caring for the Poor", verses: "1:27, 2:1-13" },
                { name: "Prayer", verses: "1:5-8, 5:13-18" },
                { name: "Partiality", verses: "2:1-13" },
                { name: "True Religion", verses: "1:26-27" }
            ],
            historicalNarrative: "James was written around AD 45-50 by James, the half-brother of Jesus and leader of the Jerusalem church. The letter addresses Jewish Christians scattered abroad, providing practical instruction for living out genuine faith. It emphasizes that true faith produces good works and godly character.",
            historicalVerses: "1:1, 1:2-4, 5:1-6",
            archaeologicalEvidence: "Archaeological evidence supports James: confirmation of the period and context; evidence of early Christian communities; confirmation of the letter's historical setting; alignment with known first-century practices.",
            mainTheme: "James emphasizes that genuine faith produces good works and transformed living. Through practical instruction, it demonstrates that faith without works is dead and that true religion involves caring for others and controlling the tongue. The book shows that wisdom comes from God and that trials can produce maturity and perseverance.",
            themeVerses: "1:2-4, 1:27, 2:17, 4:7-8"
        },
        {
            name: "1 Peter",
            whyRead: "1 Peter encourages believers facing persecution and suffering. Modern Christians learn about hope in trials, living as exiles, submission in relationships, and that suffering can be part of following Christ. It demonstrates that we have a living hope and that suffering refines our faith.",
            subjects: [
                { name: "Hope in Suffering", verses: "1:3-9, 4:12-19" },
                { name: "Living as Exiles", verses: "1:1-2, 2:11-12" },
                { name: "Submission", verses: "2:13-3:7" },
                { name: "Suffering for Righteousness", verses: "2:19-25, 3:13-17, 4:12-19" },
                { name: "The Living Hope", verses: "1:3-5" },
                { name: "Holiness", verses: "1:13-16, 2:9-10" },
                { name: "The Church", verses: "2:4-10, 5:1-11" }
            ],
            historicalNarrative: "1 Peter was written around AD 62-64 by the apostle Peter, likely from Rome, to believers scattered throughout Asia Minor who were facing persecution. The letter encourages them to stand firm in their faith, live holy lives, and remember their hope in Christ despite suffering.",
            historicalVerses: "1:1-2, 1:3-5, 5:12-14",
            archaeologicalEvidence: "Archaeological evidence supports 1 Peter: confirmation of the regions mentioned; evidence of first-century persecution; confirmation of the letter's historical setting; alignment with known first-century context.",
            mainTheme: "1 Peter emphasizes that believers have a living hope through Christ's resurrection and that suffering can refine faith. Through encouragement and instruction, it demonstrates that following Christ may involve suffering, but we have an inheritance that can never perish. The book shows that we should live as exiles, set apart for God's purposes.",
            themeVerses: "1:3-5, 2:9-10, 4:12-13, 5:8-9"
        },
        {
            name: "2 Peter",
            whyRead: "2 Peter warns against false teachers and emphasizes the certainty of Christ's return. Modern Christians learn about growing in knowledge, recognizing false teaching, God's patience, and the importance of Scripture. It demonstrates that we should be on guard and grow in grace and knowledge.",
            subjects: [
                { name: "Growing in Knowledge", verses: "1:3-11, 3:18" },
                { name: "False Teachers", verses: "2:1-22" },
                { name: "The Return of Christ", verses: "3:1-13" },
                { name: "God's Patience", verses: "3:9, 3:15" },
                { name: "Scripture", verses: "1:19-21, 3:15-16" },
                { name: "Godliness", verses: "1:3-11" },
                { name: "Divine Power", verses: "1:3-4" }
            ],
            historicalNarrative: "2 Peter was written around AD 67-68 by the apostle Peter, likely from Rome, shortly before his death. The letter warns against false teachers who were denying Christ's return and promoting immorality, emphasizing the certainty of judgment and the importance of growing in knowledge and godliness.",
            historicalVerses: "1:1-2, 1:12-15, 3:1-2",
            archaeologicalEvidence: "Archaeological evidence supports 2 Peter: confirmation of the period and context; evidence of false teaching in early church; confirmation of the letter's historical setting; alignment with known first-century context.",
            mainTheme: "2 Peter emphasizes growing in the knowledge of Christ and being on guard against false teaching. Through warnings and encouragement, it demonstrates that God's promises are certain, including Christ's return and judgment. The book shows that we should grow in grace and knowledge, making our calling and election sure.",
            themeVerses: "1:3-4, 1:19-21, 3:9, 3:18"
        },
        {
            name: "1 John",
            whyRead: "1 John emphasizes assurance of salvation and walking in the light. Modern Christians learn about God's love, abiding in Christ, recognizing true believers, and that we can know we have eternal life. It demonstrates that love for God and others are inseparable and that we should test the spirits.",
            subjects: [
                { name: "Assurance of Salvation", verses: "5:13" },
                { name: "Walking in the Light", verses: "1:5-7, 2:8-11" },
                { name: "Love", verses: "3:11-18, 4:7-21" },
                { name: "Abiding in Christ", verses: "2:24-28, 3:24" },
                { name: "Testing the Spirits", verses: "4:1-6" },
                { name: "Sin and Confession", verses: "1:8-2:2" },
                { name: "The Antichrist", verses: "2:18-23, 4:1-6" },
                { name: "Eternal Life", verses: "5:11-13, 5:20" }
            ],
            historicalNarrative: "1 John was written around AD 85-95 by the apostle John, likely from Ephesus, to churches in Asia Minor. The letter addresses false teachers (likely early Gnostics) who denied Christ's humanity and promoted false teaching. John emphasizes the reality of the incarnation and assurance of salvation.",
            historicalVerses: "1:1-4, 2:18-19, 5:13-21",
            archaeologicalEvidence: "Archaeological evidence supports 1 John: confirmation of the period and context; evidence of early Gnostic teaching; confirmation of the letter's historical setting; alignment with John's Gospel and other Johannine writings.",
            mainTheme: "1 John emphasizes that we can have assurance of eternal life and that true believers walk in the light and love others. Through tests of genuine faith, it demonstrates that those who know God love others and keep His commands. The book shows that God is love and that we should abide in Him.",
            themeVerses: "1:5, 3:16, 4:7-8, 5:13"
        },
        {
            name: "2 John",
            whyRead: "2 John emphasizes truth and love in the Christian life. Modern Christians learn about walking in truth, showing hospitality wisely, and recognizing false teachers. It demonstrates that truth and love must go together and that we should not support those who deny Christ.",
            subjects: [
                { name: "Truth and Love", verses: "1:1-6" },
                { name: "Walking in Truth", verses: "1:4" },
                { name: "False Teachers", verses: "1:7-11" },
                { name: "Hospitality", verses: "1:10-11" },
                { name: "The Command to Love", verses: "1:5-6" }
            ],
            historicalNarrative: "2 John was written around AD 85-95 by the apostle John, likely from Ephesus, to a specific church (the elect lady) and her children. The brief letter warns against false teachers who deny the incarnation and emphasizes the importance of truth and love in the Christian life.",
            historicalVerses: "1:1-3, 1:7-11, 1:12-13",
            archaeologicalEvidence: "Archaeological evidence supports 2 John: confirmation of the period and context; evidence of the letter's relationship with 1 John; confirmation of the historical setting; alignment with Johannine writings.",
            mainTheme: "2 John emphasizes that truth and love must characterize the Christian life. Through warning against false teachers, it demonstrates that we should not support those who deny Christ's incarnation. The book shows that we should walk in truth and love, being discerning about who we welcome.",
            themeVerses: "1:4, 1:6, 1:9-10"
        },
        {
            name: "3 John",
            whyRead: "3 John addresses church leadership and hospitality. Modern Christians learn about supporting faithful ministers, the importance of truth, and dealing with those who cause division. It demonstrates that we should support those who serve faithfully and stand against those who oppose the truth.",
            subjects: [
                { name: "Supporting Faithful Ministers", verses: "1:5-8" },
                { name: "Walking in Truth", verses: "1:3-4" },
                { name: "Hospitality", verses: "1:5-8" },
                { name: "Dealing with Opposition", verses: "1:9-10" },
                { name: "Doing Good", verses: "1:11" }
            ],
            historicalNarrative: "3 John was written around AD 85-95 by the apostle John, likely from Ephesus, to Gaius, a faithful believer. The brief letter commends Gaius for his hospitality to traveling ministers, warns against Diotrephes who was causing problems, and encourages continuing to support those who serve the truth.",
            historicalVerses: "1:1-4, 1:5-8, 1:9-14",
            archaeologicalEvidence: "Archaeological evidence supports 3 John: confirmation of the period and context; evidence of the letter's relationship with 1-2 John; confirmation of the historical setting; alignment with Johannine writings.",
            mainTheme: "3 John emphasizes supporting those who serve the truth and walking in truth ourselves. Through commending Gaius and warning against Diotrephes, it demonstrates that we should be partners with those who serve faithfully. The book shows that doing good and walking in truth should characterize believers.",
            themeVerses: "1:3-4, 1:8, 1:11"
        },
        {
            name: "Jude",
            whyRead: "Jude warns against false teachers and calls believers to contend for the faith. Modern Christians learn about recognizing apostasy, God's judgment, keeping ourselves in God's love, and building ourselves up in the faith. It demonstrates that we must be vigilant and stand firm in the truth.",
            subjects: [
                { name: "Contending for the Faith", verses: "1:3" },
                { name: "False Teachers", verses: "1:4-19" },
                { name: "God's Judgment", verses: "1:5-7, 1:14-15" },
                { name: "Keeping Ourselves in God's Love", verses: "1:20-21" },
                { name: "Building Up in the Faith", verses: "1:20" },
                { name: "Mercy", verses: "1:2, 1:22-23" },
                { name: "Apostasy", verses: "1:4, 1:17-19" }
            ],
            historicalNarrative: "Jude was written around AD 65-80 by Jude, the half-brother of Jesus, to believers facing false teachers who were perverting grace and denying Christ. The letter warns against these apostates, reminds readers of God's judgment, and encourages building up in the faith and keeping in God's love.",
            historicalVerses: "1:1-2, 1:3-4, 1:20-25",
            archaeologicalEvidence: "Archaeological evidence supports Jude: confirmation of the period and context; evidence of false teaching in early church; confirmation of the letter's historical setting; alignment with known first-century context.",
            mainTheme: "Jude emphasizes contending earnestly for the faith and being on guard against false teachers. Through warnings and encouragement, it demonstrates that God will judge apostates and that believers should build themselves up in the faith. The book shows that we should keep ourselves in God's love and show mercy to those who doubt.",
            themeVerses: "1:3, 1:20-21, 1:24-25"
        }
    ],
    revelation: [
        {
            name: "Revelation",
            whyRead: "Revelation reveals the ultimate victory of Christ and the hope of His return. Modern Christians learn about worship, perseverance in trials, God's sovereignty over history, and the promise of a new heaven and earth. It demonstrates that Christ is coming again and that those who overcome will reign with Him.",
            subjects: [
                { name: "The Return of Christ", verses: "1:7, 19:11-16, 22:20" },
                { name: "Worship", verses: "4:8-11, 5:9-14, 7:9-12, 19:1-8" },
                { name: "Perseverance", verses: "2:7, 2:11, 2:17, 2:26, 3:5, 3:12, 3:21" },
                { name: "God's Sovereignty", verses: "4:1-11, 19:1-21, 20:1-15" },
                { name: "The New Heaven and Earth", verses: "21:1-22:5" },
                { name: "The Church", verses: "1:20-3:22" },
                { name: "Judgment", verses: "6:1-17, 8:1-9:21, 16:1-21, 20:11-15" },
                { name: "Victory in Christ", verses: "12:11, 15:2, 21:7" }
            ],
            historicalNarrative: "Revelation was written around AD 95 by the apostle John while exiled on Patmos. The book uses apocalyptic imagery to reveal God's plan for the end times, Christ's ultimate victory, and the establishment of the new heaven and earth. It was written to encourage persecuted believers that God is in control and Christ will triumph.",
            historicalVerses: "1:1-3, 1:9-11, 22:8-21",
            archaeologicalEvidence: "Archaeological evidence supports Revelation: confirmation of Patmos; evidence of first-century persecution; confirmation of the seven churches mentioned; the book's historical framework validated by archaeology; early manuscript evidence.",
            mainTheme: "Revelation reveals that Christ is coming again and will ultimately triumph over all evil. Through visions of judgment and restoration, it demonstrates that God is sovereign over history and that those who overcome will reign with Christ. The book emphasizes worship, perseverance, and the hope of the new heaven and earth where God will dwell with His people forever.",
            themeVerses: "1:7, 19:11-16, 21:1-4, 22:20"
        }
    ]
};
