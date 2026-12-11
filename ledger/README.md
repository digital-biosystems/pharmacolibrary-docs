<div class="pklg">

### Extraction ledger <sub>KB artifacts as of 2026-12-09 19:38 · one page per panel and run group</sub>

<div class="tiles"><div class="tile"><i>Drugs processed: ATC / non-ATC / toxins</i><b>4,719 / 714 / 3,248</b><em>1,852 / 172 / 1,023 with ≥1 popPK/PD/PGx record before review</em></div><div class="tile"><i>Toxins: TK · TD · TGx records</i><b>5,514 · 1,374 · 71</b><em>Extracted records in the toxin store: toxicokinetics · toxicodynamics · toxicogenomics, in 1,118 · 404 · 18 toxins</em></div><div class="tile"><i>Literature: papers · relevant · in a record (unique)</i><b>197,813 · 24,396 · 12,078</b><em>Drugs and toxins, irrelevant papers included; 160,573 given a relevance verdict; in a record: counted after review</em></div><div class="tile"><i>Literature: abstracts · PDFs · full texts (unique)</i><b>192,679 · 55,326 · 49,309</b><em>226,970 unique PMIDs fetched from PubMed</em></div><div class="tile"><i>Ledger drugs&#x27; papers: all · relevant · extracted</i><b>192,714 · 20,420 · 4,811</b><em>Extracted: 2% of all · 24% of relevant · before review · a paper once per drug</em></div><div class="tile"><i>Ledger drugs&#x27; full text (papers)</i><b>48,949</b><em>143,765 abstract-only papers</em></div><div class="tile"><i>Full-text sources (papers)</i><b>9,875 · 38,986</b><em>GROBID-parsed PDFs · publisher JATS XML</em></div><div class="tile"><i>LLM tokens</i><b>1278.9M input</b><em>94.35M output · cross-checks included</em></div><div class="tile"><i>Domain coverage (drugs)</i><b>1025 · 669 · 138</b><em>Drugs with popPK · PD · PGx records</em></div><div class="tile"><i>Accepted records by species (top 4)</i><b>4,941 · 1,366 · 548 · 305</b><em>human · in vitro · rat · mouse</em></div><div class="tile"><i>Wanted PDFs · expected extracted</i><b>13,282 · ~3,129</b><em>At the extracted share of relevant papers (24%)</em></div><div class="tile"><i>Generated models · replicate paper</i><b>10,310 · 1,357</b><em>3,096 shipped in the 26.11.1 library · replication fails 1,073, no reference values 3,337</em></div><div class="tile"><i>Record verdicts (popPK · PD · PGx)</i><b>38,686</b><div class="bar"><span class="s1" style="width:0.0233%" title="Curated (human-checked): 9"></span><span class="s1" style="width:0.5583%" title="Reproduces paper: 216"></span><span class="s2" style="width:2.6418%" title="Reproduces with caveats: 1022"></span><span class="s2" style="width:5.8703%" title="Simulated: 2271"></span><span class="s4" style="width:17.6756%" title="Not simulated: 6838"></span><span class="s3" style="width:38.6807%" title="Needs review: 14964"></span><span class="s5" style="width:23.0419%" title="Rejected: 8914"></span><span class="s4" style="width:11.5080%" title="other: 4452"></span></div><em>curated (human-checked) 9 · reproduces paper 216 · reproduces with caveats 1,022 · simulated 2,271 · not simulated 6,838 · needs review 14,964 · rejected 8,914 · other 4,452</em></div></div>
<h3 class="csechead">Corpus</h3><div class="cstats"><div class="cbox"><h4>popPK</h4><div class="cnum"><b>9,747</b><span>records after review · front-page count</span></div><div class="cnum"><b>10,642</b><span>extracted by the scholar, before review</span></div><div class="cnum"><b class="ok">3,419</b><span>simulatable of the scholar-extracted · 32.1%</span></div><table><tr><td>topology</td><td>1C 7662 · retention 1227 · 2C 1088</td></tr><tr><td>parameterisation</td><td>mechanistic 8632 · apparent 1995</td></tr><tr><td>covariate equations</td><td>1061 (10.0%)</td></tr><tr><td>simulation criterion</td><td>Clearance and volume available</td></tr></table></div><div class="cbox"><h4>PD</h4><div class="cnum"><b>9,578</b><span>records after review · front-page count</span></div><div class="cnum"><b>6,378</b><span>extracted by the scholar, before review</span></div><div class="cnum"><b class="ok">1,084</b><span>simulatable of the scholar-extracted · 17.0%</span></div><table><tr><td>family</td><td>sigmoid_emax 1875 · emax 1286 · unknown 903</td></tr><tr><td>driver</td><td>cited_pk 2682 · conc_no_pk 1263</td></tr><tr><td>supported structures</td><td>Emax 644 · turnover 440 · effect-cmt 344</td></tr><tr><td>simulation criterion</td><td>potency + Emax, or a turnover rate</td></tr></table></div><div class="cbox"><h4>PGx</h4><div class="cnum"><b>908</b><span>records after review · front-page count</span></div><div class="cnum"><b>325</b><span>extracted by the scholar, before review</span></div><div class="cnum"><b class="ok">111</b><span>simulatable of the scholar-extracted · 34.2%</span></div><table><tr><td>mechanism</td><td>safety_allele 186 · metabolism 87</td></tr><tr><td>genes covered</td><td>46</td></tr><tr><td>simulation criterion</td><td>Named PK parameter modified</td></tr></table></div><div class="cbox"><h4>accepted records by species</h4><table class="csp"><tr><td></td><td class="n"><i>popPK</i></td><td class="n"><i>PD</i></td><td class="n"><i>PGx</i></td></tr><tr><td>human</td><td class="n">2,256</td><td class="n">2,279</td><td class="n">406</td></tr><tr><td>in vitro</td><td class="n">6</td><td class="n">1,358</td><td class="n">2</td></tr><tr><td>rat</td><td class="n">77</td><td class="n">471</td><td class="n">0</td></tr><tr><td>mouse</td><td class="n">20</td><td class="n">285</td><td class="n">0</td></tr><tr><td>human + animal</td><td class="n">26</td><td class="n">124</td><td class="n">1</td></tr><tr><td>other animal</td><td class="n">5</td><td class="n">102</td><td class="n">0</td></tr><tr><td>dog</td><td class="n">45</td><td class="n">61</td><td class="n">0</td></tr><tr><td>pig</td><td class="n">14</td><td class="n">83</td><td class="n">0</td></tr><tr><td>13 others</td><td class="n">101</td><td class="n">241</td><td class="n">4</td></tr></table><p class="cnote"><small>Records that passed their checks (popPK: closed-form checks; PGx: including guideline-derived estimates), so they differ from the extracted-record counts beside it.</small></p></div></div>

#### curated panels <sub>7 panels · a page each; e/r/o = extracted / rejected / other outcomes</sub>

| panel | scope | drugs | popPK e/r/o | PD e/r/o | PGx e/r/o |
|---|---|---|---|---|---|
| [**dbs**](/ledger/p-dbs) | Selected drug panel | 20 | <span class="n"><b class="ok">203</b><span class="sl">/</span><b class="bad">183</b><span class="sl">/</span><span class="mut">0</span></span> | <span class="n"><b class="ok">127</b><span class="sl">/</span><b class="bad">5</b><span class="sl">/</span><span class="mut">0</span></span> | <span class="n"><b class="ok">47</b><span class="sl">/</span><b class="bad">1</b><span class="sl">/</span><span class="mut">180</span></span> |
| [**ddd**](/ledger/p-ddd) | Curated reference panel; overlaps other panels | 7 | <span class="n"><b class="ok">130</b><span class="sl">/</span><b class="bad">59</b><span class="sl">/</span><span class="mut">0</span></span> | <span class="n"><b class="ok">72</b><span class="sl">/</span><b class="bad">1</b><span class="sl">/</span><span class="mut">0</span></span> | <span class="n"><b class="ok">38</b><span class="sl">/</span><b class="bad">1</b><span class="sl">/</span><span class="mut">196</span></span> |
| [**dku**](/ledger/p-dku) | Precision-dosing (TDM) panel | 5 | <span class="n"><b class="ok">186</b><span class="sl">/</span><b class="bad">72</b><span class="sl">/</span><span class="mut">0</span></span> | <span class="n"><b class="ok">41</b><span class="sl">/</span><b class="bad">1</b><span class="sl">/</span><span class="mut">0</span></span> | <span class="n"><b class="ok">11</b><span class="sl">/</span><b class="bad">0</b><span class="sl">/</span><span class="mut">79</span></span> |
| [**dn1**](/ledger/p-dn1) | Non-ATC modelling panel | 15 | <span class="n"><b class="ok">31</b><span class="sl">/</span><b class="bad">43</b><span class="sl">/</span><span class="mut">0</span></span> | <span class="n"><b class="ok">29</b><span class="sl">/</span><b class="bad">9</b><span class="sl">/</span><span class="mut">0</span></span> | <span class="n"><b class="ok">1</b><span class="sl">/</span><b class="bad">0</b><span class="sl">/</span><span class="mut">6</span></span> |
| [**do1**](/ledger/p-do1) | Oncology panel of the ADR records | 7 | <span class="n"><b class="ok">64</b><span class="sl">/</span><b class="bad">57</b><span class="sl">/</span><span class="mut">0</span></span> | <span class="n"><b class="ok">41</b><span class="sl">/</span><b class="bad">5</b><span class="sl">/</span><span class="mut">0</span></span> | <span class="n"><b class="ok">21</b><span class="sl">/</span><b class="bad">0</b><span class="sl">/</span><span class="mut">73</span></span> |
| [**dph**](/ledger/p-dph) | Diverse PGx/ATC panel | 18 | <span class="n"><b class="ok">293</b><span class="sl">/</span><b class="bad">151</b><span class="sl">/</span><span class="mut">0</span></span> | <span class="n"><b class="ok">146</b><span class="sl">/</span><b class="bad">6</b><span class="sl">/</span><span class="mut">0</span></span> | <span class="n"><b class="ok">104</b><span class="sl">/</span><b class="bad">0</b><span class="sl">/</span><span class="mut">335</span></span> |
| [**dse**](/ledger/p-dse) | Incretin/GLP-1 panel | 19 | <span class="n"><b class="ok">138</b><span class="sl">/</span><b class="bad">82</b><span class="sl">/</span><span class="mut">0</span></span> | <span class="n"><b class="ok">111</b><span class="sl">/</span><b class="bad">6</b><span class="sl">/</span><span class="mut">0</span></span> | <span class="n"><b class="ok">28</b><span class="sl">/</span><b class="bad">0</b><span class="sl">/</span><span class="mut">120</span></span> |

#### run groups <sub>125 started · 125 finished · one page each</sub>

| run group | run | ATC | drugs | time | popPK · PD · PGx extracted |
|---|---|---|---|---|---|
| [ng-w1-INF](/ledger/ng-w1-INF) | <span class="badge b-finished">finished</span> |  | 11 drugs | 2.32 h | 38 popPK · 9 PD · 0 PGx |
| [tg-AIR-1](/ledger/tg-AIR-1) | <span class="badge b-finished">finished</span> |  | 30 drugs | 6.89 h | 68 popPK · 18 PD · 1 PGx |
| [tg-AIR-10](/ledger/tg-AIR-10) | <span class="badge b-finished">finished</span> |  | 29 drugs | 6.26 h | 34 popPK · 17 PD · 0 PGx |
| [tg-AIR-11](/ledger/tg-AIR-11) | <span class="badge b-finished">finished</span> |  | 29 drugs | 3.64 h | 32 popPK · 6 PD · 0 PGx |
| [tg-AIR-12](/ledger/tg-AIR-12) | <span class="badge b-finished">finished</span> |  | 29 drugs | 6.05 h | 37 popPK · 0 PD · 1 PGx |
| [tg-AIR-13](/ledger/tg-AIR-13) | <span class="badge b-finished">finished</span> |  | 29 drugs | 3.45 h | 41 popPK · 6 PD · 0 PGx |
| [tg-AIR-2](/ledger/tg-AIR-2) | <span class="badge b-finished">finished</span> |  | 30 drugs | 1.64 h | 4 popPK · 0 PD · 0 PGx |
| [tg-AIR-3](/ledger/tg-AIR-3) | <span class="badge b-finished">finished</span> |  | 30 drugs | 4.12 h | 8 popPK · 6 PD · 0 PGx |
| [tg-AIR-4](/ledger/tg-AIR-4) | <span class="badge b-finished">finished</span> |  | 30 drugs | 3.76 h | 11 popPK · 1 PD · 0 PGx |
| [tg-AIR-5](/ledger/tg-AIR-5) | <span class="badge b-finished">finished</span> |  | 30 drugs | 1.66 h | 2 popPK · 12 PD · 0 PGx |
| [tg-AIR-6](/ledger/tg-AIR-6) | <span class="badge b-finished">finished</span> |  | 30 drugs | 5.62 h | 16 popPK · 8 PD · 0 PGx |
| [tg-AIR-7](/ledger/tg-AIR-7) | <span class="badge b-finished">finished</span> |  | 30 drugs | 1.95 h | 4 popPK · 2 PD · 0 PGx |
| [tg-AIR-8](/ledger/tg-AIR-8) | <span class="badge b-finished">finished</span> |  | 29 drugs | 1.72 h | 5 popPK · 0 PD · 0 PGx |
| [tg-AIR-9](/ledger/tg-AIR-9) | <span class="badge b-finished">finished</span> |  | 29 drugs | 2.74 h | 12 popPK · 9 PD · 0 PGx |
| [tg-ANIM-1](/ledger/tg-ANIM-1) | <span class="badge b-finished">finished</span> |  | 30 drugs | 9.53 h | 16 popPK · 11 PD · 1 PGx |
| [tg-ANIM-2](/ledger/tg-ANIM-2) | <span class="badge b-finished">finished</span> |  | 30 drugs | 12.13 h | 15 popPK · 9 PD · 6 PGx |
| [tg-ANIM-3](/ledger/tg-ANIM-3) | <span class="badge b-finished">finished</span> |  | 29 drugs | 6.58 h | 18 popPK · 21 PD · 0 PGx |
| [tg-ANIM-4](/ledger/tg-ANIM-4) | <span class="badge b-finished">finished</span> |  | 29 drugs | 0.86 h | 30 popPK · 31 PD · 1 PGx |
| [tg-ANIM-5](/ledger/tg-ANIM-5) | <span class="badge b-finished">finished</span> |  | 29 drugs | 6.40 h | 13 popPK · 9 PD · 0 PGx |
| [tg-ANIM-6](/ledger/tg-ANIM-6) | <span class="badge b-finished">finished</span> |  | 29 drugs | 4.07 h | 33 popPK · 17 PD · 1 PGx |
| [tg-ANIM-7](/ledger/tg-ANIM-7) | <span class="badge b-finished">finished</span> |  | 29 drugs | 0.52 h | 38 popPK · 9 PD · 3 PGx |
| [tg-ANIM-8](/ledger/tg-ANIM-8) | <span class="badge b-finished">finished</span> |  | 29 drugs | 10.79 h | 76 popPK · 0 PD · 7 PGx |
| [tg-ANIM-9](/ledger/tg-ANIM-9) | <span class="badge b-finished">finished</span> |  | 29 drugs | 10.50 h | 43 popPK · 7 PD · 0 PGx |
| [tg-BACT-1](/ledger/tg-BACT-1) | <span class="badge b-finished">finished</span> |  | 30 drugs |  | 6 popPK · 18 PD · 0 PGx |
| [tg-BACT-2](/ledger/tg-BACT-2) | <span class="badge b-finished">finished</span> |  | 29 drugs | 0.20 h | 30 popPK · 0 PD · 1 PGx |
| [tg-CIG-1](/ledger/tg-CIG-1) | <span class="badge b-finished">finished</span> |  | 29 drugs |  | 31 popPK · 132 PD · 2 PGx |
| [tg-CIG-2](/ledger/tg-CIG-2) | <span class="badge b-finished">finished</span> |  | 29 drugs |  | 39 popPK · 62 PD · 3 PGx |
| [tg-DRUG-1](/ledger/tg-DRUG-1) | <span class="badge b-finished">finished</span> |  | 30 drugs | 8.72 h | 224 popPK · 0 PD · 20 PGx |
| [tg-DRUG-10](/ledger/tg-DRUG-10) | <span class="badge b-finished">finished</span> |  | 30 drugs |  | 112 popPK · 54 PD · 23 PGx |
| [tg-DRUG-11](/ledger/tg-DRUG-11) | <span class="badge b-finished">finished</span> |  | 29 drugs | 18.08 h | 141 popPK · 199 PD · 2 PGx |
| [tg-DRUG-12](/ledger/tg-DRUG-12) | <span class="badge b-finished">finished</span> |  | 29 drugs | 12.07 h | 189 popPK · 0 PD · 19 PGx |
| [tg-DRUG-13](/ledger/tg-DRUG-13) | <span class="badge b-finished">finished</span> |  | 29 drugs |  | 207 popPK · 63 PD · 6 PGx |
| [tg-DRUG-2](/ledger/tg-DRUG-2) | <span class="badge b-finished">finished</span> |  | 30 drugs |  | 126 popPK · 116 PD · 32 PGx |
| [tg-DRUG-3](/ledger/tg-DRUG-3) | <span class="badge b-finished">finished</span> |  | 30 drugs | 14.18 h | 194 popPK · 0 PD · 8 PGx |
| [tg-DRUG-4](/ledger/tg-DRUG-4) | <span class="badge b-finished">finished</span> |  | 30 drugs | 24.98 h | 209 popPK · 93 PD · 23 PGx |
| [tg-DRUG-5](/ledger/tg-DRUG-5) | <span class="badge b-finished">finished</span> |  | 30 drugs | 16.01 h | 176 popPK · 69 PD · 4 PGx |
| [tg-DRUG-6](/ledger/tg-DRUG-6) | <span class="badge b-finished">finished</span> |  | 30 drugs | 3.25 h | 270 popPK · 0 PD · 47 PGx |
| [tg-DRUG-7](/ledger/tg-DRUG-7) | <span class="badge b-finished">finished</span> |  | 30 drugs |  | 262 popPK · 161 PD · 2 PGx |
| [tg-DRUG-8](/ledger/tg-DRUG-8) | <span class="badge b-finished">finished</span> |  | 30 drugs | 0.51 h | 163 popPK · 78 PD · 5 PGx |
| [tg-DRUG-9](/ledger/tg-DRUG-9) | <span class="badge b-finished">finished</span> |  | 30 drugs | 21.23 h | 237 popPK · 0 PD · 5 PGx |
| [tg-FOOD-1](/ledger/tg-FOOD-1) | <span class="badge b-finished">finished</span> |  | 30 drugs | 5.24 h | 25 popPK · 10 PD · 0 PGx |
| [tg-FOOD-10](/ledger/tg-FOOD-10) | <span class="badge b-finished">finished</span> |  | 29 drugs | 14.79 h | 66 popPK · 85 PD · 4 PGx |
| [tg-FOOD-11](/ledger/tg-FOOD-11) | <span class="badge b-finished">finished</span> |  | 29 drugs | 7.46 h | 34 popPK · 0 PD · 6 PGx |
| [tg-FOOD-12](/ledger/tg-FOOD-12) | <span class="badge b-finished">finished</span> |  | 29 drugs | 0.71 h | 59 popPK · 68 PD · 5 PGx |
| [tg-FOOD-13](/ledger/tg-FOOD-13) | <span class="badge b-finished">finished</span> |  | 29 drugs | 11.69 h | 51 popPK · 48 PD · 0 PGx |
| [tg-FOOD-14](/ledger/tg-FOOD-14) | <span class="badge b-finished">finished</span> |  | 29 drugs | 10.84 h | 115 popPK · 0 PD · 4 PGx |
| [tg-FOOD-2](/ledger/tg-FOOD-2) | <span class="badge b-finished">finished</span> |  | 30 drugs | 1.66 h | 49 popPK · 21 PD · 0 PGx |
| [tg-FOOD-3](/ledger/tg-FOOD-3) | <span class="badge b-finished">finished</span> |  | 30 drugs | 12.71 h | 83 popPK · 44 PD · 1 PGx |
| [tg-FOOD-4](/ledger/tg-FOOD-4) | <span class="badge b-finished">finished</span> |  | 30 drugs | 11.78 h | 94 popPK · 2 PD · 4 PGx |
| [tg-FOOD-5](/ledger/tg-FOOD-5) | <span class="badge b-finished">finished</span> |  | 30 drugs | 0.10 h | 52 popPK · 42 PD · 1 PGx |
| [tg-FOOD-6](/ledger/tg-FOOD-6) | <span class="badge b-finished">finished</span> |  | 30 drugs | 6.95 h | 18 popPK · 8 PD · 0 PGx |
| [tg-FOOD-7](/ledger/tg-FOOD-7) | <span class="badge b-finished">finished</span> |  | 30 drugs | 9.66 h | 113 popPK · 0 PD · 1 PGx |
| [tg-FOOD-8](/ledger/tg-FOOD-8) | <span class="badge b-finished">finished</span> |  | 29 drugs | 12.40 h | 133 popPK · 50 PD · 9 PGx |
| [tg-FOOD-9](/ledger/tg-FOOD-9) | <span class="badge b-finished">finished</span> |  | 29 drugs | 8.42 h | 17 popPK · 23 PD · 0 PGx |
| [tg-FUNG-1](/ledger/tg-FUNG-1) | <span class="badge b-finished">finished</span> |  | 27 drugs | 2.52 h | 38 popPK · 0 PD · 0 PGx |
| [tg-FUNG-2](/ledger/tg-FUNG-2) | <span class="badge b-finished">finished</span> |  | 27 drugs | 8.35 h | 51 popPK · 15 PD · 0 PGx |
| [tg-FUNG-3](/ledger/tg-FUNG-3) | <span class="badge b-finished">finished</span> |  | 27 drugs | 7.62 h | 33 popPK · 12 PD · 0 PGx |
| [tg-FUNG-4](/ledger/tg-FUNG-4) | <span class="badge b-finished">finished</span> |  | 27 drugs | 3.02 h | 16 popPK · 0 PD · 0 PGx |
| [tg-FUNG-5](/ledger/tg-FUNG-5) | <span class="badge b-finished">finished</span> |  | 27 drugs | 6.27 h | 20 popPK · 15 PD · 0 PGx |
| [tg-FUNG-6](/ledger/tg-FUNG-6) | <span class="badge b-finished">finished</span> |  | 26 drugs | 0.05 h | 16 popPK · 10 PD · 0 PGx |
| [tg-HOUS-1](/ledger/tg-HOUS-1) | <span class="badge b-finished">finished</span> |  | 30 drugs | 2.26 h | 19 popPK · 0 PD · 0 PGx |
| [tg-HOUS-2](/ledger/tg-HOUS-2) | <span class="badge b-finished">finished</span> |  | 30 drugs | 5.60 h | 19 popPK · 8 PD · 1 PGx |
| [tg-HOUS-3](/ledger/tg-HOUS-3) | <span class="badge b-finished">finished</span> |  | 29 drugs | 10.29 h | 58 popPK · 22 PD · 1 PGx |
| [tg-HOUS-4](/ledger/tg-HOUS-4) | <span class="badge b-finished">finished</span> |  | 29 drugs | 1.50 h | 1 popPK · 0 PD · 0 PGx |
| [tg-IND-1](/ledger/tg-IND-1) | <span class="badge b-finished">finished</span> |  | 29 drugs | 3.96 h | 3 popPK · 11 PD · 0 PGx |
| [tg-IND-10](/ledger/tg-IND-10) | <span class="badge b-finished">finished</span> |  | 29 drugs | 4.80 h | 10 popPK · 3 PD · 0 PGx |
| [tg-IND-11](/ledger/tg-IND-11) | <span class="badge b-finished">finished</span> |  | 29 drugs | 0.84 h | 0 popPK · 0 PD · 0 PGx |
| [tg-IND-12](/ledger/tg-IND-12) | <span class="badge b-finished">finished</span> |  | 29 drugs | 5.28 h | 10 popPK · 1 PD · 0 PGx |
| [tg-IND-13](/ledger/tg-IND-13) | <span class="badge b-finished">finished</span> |  | 29 drugs | 5.11 h | 1 popPK · 2 PD · 0 PGx |
| [tg-IND-14](/ledger/tg-IND-14) | <span class="badge b-finished">finished</span> |  | 29 drugs | 0.98 h | 0 popPK · 0 PD · 0 PGx |
| [tg-IND-15](/ledger/tg-IND-15) | <span class="badge b-finished">finished</span> |  | 29 drugs | 3.42 h | 11 popPK · 6 PD · 0 PGx |
| [tg-IND-16](/ledger/tg-IND-16) | <span class="badge b-finished">finished</span> |  | 29 drugs | 2.31 h | 3 popPK · 3 PD · 0 PGx |
| [tg-IND-17](/ledger/tg-IND-17) | <span class="badge b-finished">finished</span> |  | 29 drugs | 1.15 h | 0 popPK · 0 PD · 0 PGx |
| [tg-IND-18](/ledger/tg-IND-18) | <span class="badge b-finished">finished</span> |  | 29 drugs | 4.92 h | 0 popPK · 0 PD · 0 PGx |
| [tg-IND-19](/ledger/tg-IND-19) | <span class="badge b-finished">finished</span> |  | 28 drugs | 2.53 h | 2 popPK · 0 PD · 0 PGx |
| [tg-IND-2](/ledger/tg-IND-2) | <span class="badge b-finished">finished</span> |  | 29 drugs | 0.20 h | 0 popPK · 0 PD · 0 PGx |
| [tg-IND-3](/ledger/tg-IND-3) | <span class="badge b-finished">finished</span> |  | 29 drugs | 1.23 h | 0 popPK · 0 PD · 0 PGx |
| [tg-IND-4](/ledger/tg-IND-4) | <span class="badge b-finished">finished</span> |  | 29 drugs | 0.51 h | 0 popPK · 2 PD · 0 PGx |
| [tg-IND-5](/ledger/tg-IND-5) | <span class="badge b-finished">finished</span> |  | 29 drugs | 0.18 h | 0 popPK · 0 PD · 0 PGx |
| [tg-IND-6](/ledger/tg-IND-6) | <span class="badge b-finished">finished</span> |  | 29 drugs | 3.26 h | 4 popPK · 6 PD · 0 PGx |
| [tg-IND-7](/ledger/tg-IND-7) | <span class="badge b-finished">finished</span> |  | 29 drugs | 1.90 h | 1 popPK · 0 PD · 0 PGx |
| [tg-IND-8](/ledger/tg-IND-8) | <span class="badge b-finished">finished</span> |  | 29 drugs | 0.44 h | 0 popPK · 0 PD · 0 PGx |
| [tg-IND-9](/ledger/tg-IND-9) | <span class="badge b-finished">finished</span> |  | 29 drugs | 1.02 h | 2 popPK · 2 PD · 0 PGx |
| [tg-PCB-1](/ledger/tg-PCB-1) | <span class="badge b-finished">finished</span> |  | 26 drugs | 0.70 h | 1 popPK · 0 PD · 0 PGx |
| [tg-PCB-2](/ledger/tg-PCB-2) | <span class="badge b-finished">finished</span> |  | 26 drugs | 0.42 h | 0 popPK · 0 PD · 0 PGx |
| [tg-PCB-3](/ledger/tg-PCB-3) | <span class="badge b-finished">finished</span> |  | 26 drugs | 0.86 h | 2 popPK · 1 PD · 0 PGx |
| [tg-PCB-4](/ledger/tg-PCB-4) | <span class="badge b-finished">finished</span> |  | 26 drugs | 0.51 h | 2 popPK · 4 PD · 0 PGx |
| [tg-PCB-5](/ledger/tg-PCB-5) | <span class="badge b-finished">finished</span> |  | 25 drugs | 0.80 h | 0 popPK · 0 PD · 0 PGx |
| [tg-PEST-1](/ledger/tg-PEST-1) | <span class="badge b-finished">finished</span> |  | 30 drugs | 0.23 h | 3 popPK · 2 PD · 0 PGx |
| [tg-PEST-10](/ledger/tg-PEST-10) | <span class="badge b-finished">finished</span> |  | 29 drugs | 5.11 h | 34 popPK · 12 PD · 0 PGx |
| [tg-PEST-11](/ledger/tg-PEST-11) | <span class="badge b-finished">finished</span> |  | 29 drugs | 2.98 h | 0 popPK · 0 PD · 0 PGx |
| [tg-PEST-12](/ledger/tg-PEST-12) | <span class="badge b-finished">finished</span> |  | 29 drugs | 4.33 h | 19 popPK · 26 PD · 0 PGx |
| [tg-PEST-13](/ledger/tg-PEST-13) | <span class="badge b-finished">finished</span> |  | 29 drugs | 4.67 h | 17 popPK · 16 PD · 0 PGx |
| [tg-PEST-14](/ledger/tg-PEST-14) | <span class="badge b-finished">finished</span> |  | 29 drugs | 3.35 h | 0 popPK · 0 PD · 0 PGx |
| [tg-PEST-15](/ledger/tg-PEST-15) | <span class="badge b-finished">finished</span> |  | 29 drugs | 4.03 h | 22 popPK · 8 PD · 0 PGx |
| [tg-PEST-16](/ledger/tg-PEST-16) | <span class="badge b-finished">finished</span> |  | 29 drugs | 5.80 h | 16 popPK · 9 PD · 0 PGx |
| [tg-PEST-17](/ledger/tg-PEST-17) | <span class="badge b-finished">finished</span> |  | 29 drugs | 8.64 h | 24 popPK · 12 PD · 0 PGx |
| [tg-PEST-18](/ledger/tg-PEST-18) | <span class="badge b-finished">finished</span> |  | 29 drugs | 3.37 h | 2 popPK · 12 PD · 0 PGx |
| [tg-PEST-19](/ledger/tg-PEST-19) | <span class="badge b-finished">finished</span> |  | 29 drugs | 3.79 h | 17 popPK · 15 PD · 0 PGx |
| [tg-PEST-2](/ledger/tg-PEST-2) | <span class="badge b-finished">finished</span> |  | 30 drugs | 0.60 h | 0 popPK · 1 PD · 0 PGx |
| [tg-PEST-20](/ledger/tg-PEST-20) | <span class="badge b-finished">finished</span> |  | 29 drugs | 8.60 h | 29 popPK · 28 PD · 0 PGx |
| [tg-PEST-21](/ledger/tg-PEST-21) | <span class="badge b-finished">finished</span> |  | 29 drugs | 8.02 h | 26 popPK · 29 PD · 0 PGx |
| [tg-PEST-22](/ledger/tg-PEST-22) | <span class="badge b-finished">finished</span> |  | 29 drugs | 4.72 h | 4 popPK · 10 PD · 0 PGx |
| [tg-PEST-23](/ledger/tg-PEST-23) | <span class="badge b-finished">finished</span> |  | 29 drugs | 8.20 h | 3 popPK · 13 PD · 0 PGx |
| [tg-PEST-24](/ledger/tg-PEST-24) | <span class="badge b-finished">finished</span> |  | 29 drugs | 6.32 h | 7 popPK · 160 PD · 5 PGx |
| [tg-PEST-25](/ledger/tg-PEST-25) | <span class="badge b-finished">finished</span> |  | 29 drugs | 3.91 h | 20 popPK · 131 PD · 3 PGx |
| [tg-PEST-3](/ledger/tg-PEST-3) | <span class="badge b-finished">finished</span> |  | 30 drugs | 1.72 h | 0 popPK · 11 PD · 0 PGx |
| [tg-PEST-4](/ledger/tg-PEST-4) | <span class="badge b-finished">finished</span> |  | 30 drugs | 0.57 h | 0 popPK · 1 PD · 0 PGx |
| [tg-PEST-5](/ledger/tg-PEST-5) | <span class="badge b-finished">finished</span> |  | 30 drugs | 1.14 h | 8 popPK · 5 PD · 0 PGx |
| [tg-PEST-6](/ledger/tg-PEST-6) | <span class="badge b-finished">finished</span> |  | 29 drugs | 1.86 h | 5 popPK · 0 PD · 0 PGx |
| [tg-PEST-7](/ledger/tg-PEST-7) | <span class="badge b-finished">finished</span> |  | 29 drugs | 1.03 h | 1 popPK · 0 PD · 0 PGx |
| [tg-PEST-8](/ledger/tg-PEST-8) | <span class="badge b-finished">finished</span> |  | 29 drugs | 2.89 h | 4 popPK · 12 PD · 0 PGx |
| [tg-PEST-9](/ledger/tg-PEST-9) | <span class="badge b-finished">finished</span> |  | 29 drugs | 7.39 h | 30 popPK · 14 PD · 2 PGx |
| [tg-PLANT-1](/ledger/tg-PLANT-1) | <span class="badge b-finished">finished</span> |  | 29 drugs | 4.57 h | 30 popPK · 29 PD · 0 PGx |
| [tg-PLANT-2](/ledger/tg-PLANT-2) | <span class="badge b-finished">finished</span> |  | 29 drugs | 9.38 h | 61 popPK · 80 PD · 0 PGx |
| [tg-PLANT-3](/ledger/tg-PLANT-3) | <span class="badge b-finished">finished</span> |  | 29 drugs | 1.60 h | 61 popPK · 111 PD · 4 PGx |
| [tg-PLANT-4](/ledger/tg-PLANT-4) | <span class="badge b-finished">finished</span> |  | 29 drugs | 9.94 h | 35 popPK · 23 PD · 0 PGx |
| [tg-PLANT-5](/ledger/tg-PLANT-5) | <span class="badge b-finished">finished</span> |  | 29 drugs | 11.17 h | 38 popPK · 0 PD · 2 PGx |
| [tg-PLANT-6](/ledger/tg-PLANT-6) | <span class="badge b-finished">finished</span> |  | 29 drugs | 13.99 h | 81 popPK · 0 PD · 7 PGx |
| [tg-POLL-1](/ledger/tg-POLL-1) | <span class="badge b-finished">finished</span> |  | 27 drugs | 1.19 h | 3 popPK · 0 PD · 0 PGx |
| [tg-POLL-2](/ledger/tg-POLL-2) | <span class="badge b-finished">finished</span> |  | 26 drugs | 2.90 h | 4 popPK · 0 PD · 0 PGx |
| [tg-POLL-3](/ledger/tg-POLL-3) | <span class="badge b-finished">finished</span> |  | 26 drugs | 2.59 h | 21 popPK · 11 PD · 0 PGx |
| [tg-SYN+1](/ledger/tg-SYN_1) | <span class="badge b-finished">finished</span> |  | 17 drugs | 5.15 h | 44 popPK · 14 PD · 1 PGx |
| [tg-UREM-1](/ledger/tg-UREM-1) | <span class="badge b-finished">finished</span> |  | 27 drugs | 2.14 h | 34 popPK · 13 PD · 6 PGx |
| [tg-UREM-2](/ledger/tg-UREM-2) | <span class="badge b-finished">finished</span> |  | 26 drugs | 12.95 h | 60 popPK · 24 PD · 0 PGx |

<sub>The pooled [full-text requests](/ledger/wanted) list 9887 paper(s) a reader could still retrieve by hand.</sub>
<!-- bench:start -->

### Model benchmark <sub>ddd panel, curated truth · 7 runs · latest 2026-12-05</sub>

<p class="pnote">Each model reads the 17 curated ddd papers twice: with the staged scholar (screen → locate → transcribe → interpret → validate) and with the naive scholar (one LLM call per paper). Counts, accuracy, precision and F1 are for the staged scholar, pooled over popPK, PD and PGx (the three domains&#x27; TP/FP/FN/TN summed); naive F1 is pooled the same way. Trend: the staged F1 over the runs, with ▲ up, ▼ down or ▬ the same as the previous run (within ±0.03 it counts as the same). Time and tokens are the staged run&#x27;s. Table rows differ in load (4 models ran at once, e-INFRA rate limits included in the time).</p>

<div class="scroll"><table><thead><tr><th>model</th><th>TP</th><th>FP</th><th>FN</th><th>TN</th><th title="accuracy">acc.</th><th title="precision">prec.</th><th>F1</th><th>naive F1</th><th>trend</th><th>time</th><th title="input tokens">i.tok.</th><th title="output tokens">o.tok.</th></tr></thead><tbody><tr><th scope="row">qwen3.8-flash-next</th><td class="n ok">179</td><td class="n bad">4</td><td class="n bad">11</td><td class="n">188</td><td class="n">0.961</td><td class="n">0.978</td><td class="n"><b>0.960</b></td><td class="n">0.686</td><td class="n"><span class="ok" title="up: +0.147 F1 against the previous run"><svg width="84" height="18" viewBox="0 0 84 18" role="img" aria-label="F1 over the last 7 runs"><polyline fill="none" stroke="currentColor" stroke-width="1.5" points="2.0,10.5 15.3,7.9 28.7,6.0 42.0,3.3 55.3,6.7 68.7,16.0 82.0,2.0"/><circle cx="82.0" cy="2.0" r="2" fill="currentColor"/></svg> ▲</span></td><td class="n">0:15 h</td><td class="n">682k</td><td class="n">47k</td></tr><tr><th scope="row">qwen3.8-27b</th><td class="n ok">178</td><td class="n bad">3</td><td class="n bad">12</td><td class="n">188</td><td class="n">0.961</td><td class="n">0.983</td><td class="n"><b>0.960</b></td><td class="n">0.627</td><td class="n"><span class="ok" title="up: +0.149 F1 against the previous run"><svg width="84" height="18" viewBox="0 0 84 18" role="img" aria-label="F1 over the last 7 runs"><polyline fill="none" stroke="currentColor" stroke-width="1.5" points="2.0,2.6 15.3,6.1 28.7,2.7 42.0,4.1 55.3,4.8 68.7,16.0 82.0,2.0"/><circle cx="82.0" cy="2.0" r="2" fill="currentColor"/></svg> ▲</span></td><td class="n">0:14 h</td><td class="n">634k</td><td class="n">68k</td></tr><tr><th scope="row">deepseek-v4.1-flash</th><td class="n ok">176</td><td class="n bad">12</td><td class="n bad">14</td><td class="n">188</td><td class="n">0.933</td><td class="n">0.936</td><td class="n"><b>0.931</b></td><td class="n">0.598</td><td class="n"><span class="ok" title="up: +0.070 F1 against the previous run"><svg width="84" height="18" viewBox="0 0 84 18" role="img" aria-label="F1 over the last 7 runs"><polyline fill="none" stroke="currentColor" stroke-width="1.5" points="2.0,4.4 15.3,12.3 28.7,2.0 42.0,5.2 55.3,16.0 68.7,10.1 82.0,2.9"/><circle cx="82.0" cy="2.9" r="2" fill="currentColor"/></svg> ▲</span></td><td class="n">2:33 h</td><td class="n">618k</td><td class="n">584k</td></tr><tr><th scope="row">kimi-k3.1-pro</th><td class="n ok">170</td><td class="n bad">7</td><td class="n bad">20</td><td class="n">188</td><td class="n">0.930</td><td class="n">0.960</td><td class="n"><b>0.926</b></td><td class="n">0.644</td><td class="n"><span class="mut" title="same: +0.014 F1 against the previous run"><svg width="84" height="18" viewBox="0 0 84 18" role="img" aria-label="F1 over the last 7 runs"><polyline fill="none" stroke="currentColor" stroke-width="1.5" points="2.0,6.2 15.3,16.0 28.7,4.2 42.0,6.1 55.3,11.7 68.7,2.9 82.0,2.0"/><circle cx="82.0" cy="2.0" r="2" fill="currentColor"/></svg> ▬</span></td><td class="n">0:46 h</td><td class="n">624k</td><td class="n">42k</td></tr><tr><th scope="row">glm-5.3-flash</th><td class="n ok">169</td><td class="n bad">8</td><td class="n bad">21</td><td class="n">188</td><td class="n">0.925</td><td class="n">0.955</td><td class="n"><b>0.921</b></td><td class="n">0.530</td><td class="n"><span class="mut" title="same: +0.014 F1 against the previous run"><svg width="84" height="18" viewBox="0 0 84 18" role="img" aria-label="F1 over the last 7 runs"><polyline fill="none" stroke="currentColor" stroke-width="1.5" points="2.0,10.4 15.3,9.6 28.7,10.1 42.0,10.9 55.3,9.0 68.7,9.1 82.0,7.1"/><circle cx="82.0" cy="7.1" r="2" fill="currentColor"/></svg> ▬</span></td><td class="n">4:43 h</td><td class="n">686k</td><td class="n">980k</td></tr><tr><th scope="row">gpt-oss-120b</th><td class="n ok">161</td><td class="n bad">8</td><td class="n bad">29</td><td class="n">188</td><td class="n">0.904</td><td class="n">0.953</td><td class="n"><b>0.897</b></td><td class="n">0.491</td><td class="n"><span class="ok" title="up: +0.074 F1 against the previous run"><svg width="84" height="18" viewBox="0 0 84 18" role="img" aria-label="F1 over the last 7 runs"><polyline fill="none" stroke="currentColor" stroke-width="1.5" points="2.0,4.4 15.3,14.4 28.7,12.1 42.0,9.3 55.3,6.9 68.7,14.0 82.0,3.6"/><circle cx="82.0" cy="3.6" r="2" fill="currentColor"/></svg> ▲</span></td><td class="n">0:29 h</td><td class="n">634k</td><td class="n">221k</td></tr><tr><th scope="row">mistral-medium-3.5</th><td class="n ok">162</td><td class="n bad">13</td><td class="n bad">29</td><td class="n">188</td><td class="n">0.893</td><td class="n">0.926</td><td class="n"><b>0.885</b></td><td class="n">0.611</td><td class="n"><span class="mut" title="same: +0.025 F1 against the previous run"><svg width="84" height="18" viewBox="0 0 84 18" role="img" aria-label="F1 over the last 7 runs"><polyline fill="none" stroke="currentColor" stroke-width="1.5" points="2.0,5.0 15.3,9.6 28.7,16.0 42.0,6.4 55.3,7.8 68.7,5.2 82.0,2.0"/><circle cx="82.0" cy="2.0" r="2" fill="currentColor"/></svg> ▬</span></td><td class="n">0:31 h</td><td class="n">633k</td><td class="n">46k</td></tr><tr><th scope="row">gemma4</th><td class="n ok">138</td><td class="n bad">8</td><td class="n bad">51</td><td class="n">188</td><td class="n">0.847</td><td class="n">0.945</td><td class="n"><b>0.824</b></td><td class="n">0.621</td><td class="n"><span class="mut" title="same: +0.004 F1 against the previous run"><svg width="84" height="18" viewBox="0 0 84 18" role="img" aria-label="F1 over the last 7 runs"><polyline fill="none" stroke="currentColor" stroke-width="1.5" points="2.0,3.1 15.3,2.0 28.7,16.0 42.0,11.4 55.3,13.0 68.7,3.9 82.0,3.4"/><circle cx="82.0" cy="3.4" r="2" fill="currentColor"/></svg> ▬</span></td><td class="n">1:24 h</td><td class="n">628k</td><td class="n">39k</td></tr></tbody></table></div>

<p class="pnote"><a href="#/ledger/benchmarks">Trends, naive scholar and every run →</a></p>
<!-- bench:end -->


<details>
<summary>Ledger definitions</summary>

- **Time:** recorded elapsed time for the latest agent run. Amber marks durations >24 h,
  which may include interruption intervals rather than active processing time.
- **Papers / rel:** indexed papers / papers retained by at least one domain's relevance assessment.
- **Full text:** GROBID-derived TEI · publisher JATS XML · PDF-extracted text · abstract only.
- **Access:** retrieval-route classification, not licence status. Open-source routes are
  Europe PMC, Unpaywall, OpenAlex, CORE, and Semantic Scholar; other routes are classified separately.
- **Supplement:** supplementary material with or without NONMEM control-stream markers.
- **Review / models / gap-fill:** secondary-reference papers, derived models, and substituted
  parameter values. PGx gap-fill is not applicable to records without parameter lists.
- **popPK / PD / PGx:** extracted / rejected / other validation outcomes.
- **Tokens in/out:** recorded input/output tokens across all models and stages, including
  cross-check readers and adjudication calls in the reported run. These are run totals, not lifetime usage.
- **Baseline comparison:** change relative to the model's first periodic benchmark run
  (`scripts/eval/benchmark-periodic.sh`); within ±0.03 F1 it is run-to-run noise.
- **Literature: papers · relevant · in a record (unique):** every paper fetched for a drug or
  a toxin, irrelevant ones included, counted once by DOI (else PMID) · papers relevant to at
  least one domain · papers behind a record counted after review. Counted over the whole
  knowledge base (`docs/literature.py`, also in `data/literature.json`).
- **Literature: abstracts · PDFs · full texts (unique):** of those papers, the ones with an
  abstract · a downloaded PDF · text extracted from it; below, the unique PMIDs the PubMed
  searches returned.
- **Ledger drugs' papers: all · relevant · extracted:** over the drugs listed in this ledger
  (panels and run groups), a paper once per drug: indexed papers · papers retained by at least
  one domain's relevance assessment · papers that gave at least one extracted popPK, PD or PGx
  record; below, the extracted papers as a share of all and of relevant papers.
- **Wanted PDFs · expected extracted:** papers whose full text is requested · how many of
  them are expected to give at least one extracted record, assuming the extracted share of
  relevant papers (extracted / relevant).

</details>

</div>

