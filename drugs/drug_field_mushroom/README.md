<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Field mushroom&quot;}]"></div>

# Field mushroom

- **generic name:** Field mushroom
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15605](https://go.drugbank.com/drugs/DB15605) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Agaricus_campestris">Wikipedia</a></small></p>

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 06:42 | 52:58 | 0/0/0 | 0/0/0 | 0/0/0 | 1,936,392/37,105 | einfracz / qwen3.8-27b | 70 | 42/28 | 70/0 | 0 |

## Coverage

- **PubMed hits:** 1388 matched, 238 returned
- **screened:** 50  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_49 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Thaoboonruang_2026.pdf` | Thaoboonruang N et al., Development of a Physiologically Based…, European journal of drug me… (2026) | popPK | 10 | [10.1007/s13318-026-01033-x](https://doi.org/10.1007/s13318-026-01033-x) | [42663926](https://pubmed.ncbi.nlm.nih.gov/42663926) | The paper describes a PBPK model for psilocybin/psilocin (field_mushroom) in humans, but the specific numeric parameter values (CL, V, etc.) are not present in the provided abstract text. |
| `Hu_2009.pdf` | Hu H et al., Comparative study of antioxidant activi…, Journal of bioscience and b… (2009) | pd | 5 | [10.1016/j.jbiosc.2008.09.004](https://doi.org/10.1016/j.jbiosc.2008.09.004) | [19147108](https://www.ncbi.nlm.nih.gov/pubmed/19147108) | metadata signals extractable PD data (EC50) |
| `Thia_2020.pdf` | Thia E et al., In vitro and in vivo screening for envi…, Water research (2020) | pd | 5 | [10.1016/j.watres.2020.116208](https://doi.org/10.1016/j.watres.2020.116208) | [32726716](https://www.ncbi.nlm.nih.gov/pubmed/32726716) | metadata signals extractable PD data (EC50) |
| `Zhu_2023.pdf` | Zhu H et al., Nutritional value, elemental bioaccumul…, Food research international… (2023) | pd | 5 | [10.1016/j.foodres.2023.113358](https://doi.org/10.1016/j.foodres.2023.113358) | [37803660](https://www.ncbi.nlm.nih.gov/pubmed/37803660) | metadata signals extractable PD data (EC50) |
| `Abdullah_2016.pdf` | Abdullah N et al., Potential use of Lentinus squarrosulus…, Journal of the science of f… (2016) | pd | 4 | [10.1002/jsfa.7242](https://doi.org/10.1002/jsfa.7242) | [25926021](https://www.ncbi.nlm.nih.gov/pubmed/25926021) | metadata signals extractable PD data (EC50) |
| `Acharya_2019.pdf` | Acharya K et al., Microanatomical and Physicochemical Cha…, Turkish journal of pharmace… (2019) | pd | 4 | [10.4274/tjps.19981](https://doi.org/10.4274/tjps.19981) | [32454699](https://www.ncbi.nlm.nih.gov/pubmed/32454699) | metadata signals extractable PD data (EC50) |
| `Afrin_2016.pdf` | Afrin S et al., Eritadenine from Edible Mushrooms Inhib…, Journal of agricultural and… (2016) | pd | 4 | [10.1021/acs.jafc.5b05869](https://doi.org/10.1021/acs.jafc.5b05869) | [26938194](https://www.ncbi.nlm.nih.gov/pubmed/26938194) | metadata signals extractable PD data (IC50) |
| `Azeem_2020.pdf` | Azeem U et al., In Vitro Antioxidant Efficacy of Some S…, International journal of me… (2020) | pd | 4 | [10.1615/IntJMedMushrooms.2020035358](https://doi.org/10.1615/IntJMedMushrooms.2020035358) | [32865921](https://www.ncbi.nlm.nih.gov/pubmed/32865921) | metadata signals extractable PD data (EC50) |
| `Biswas_2024.pdf` | Biswas PR et al., Investigation of Antioxidant Activity,…, International journal of me… (2024) | pd | 4 | [10.1615/IntJMedMushrooms.2023051310](https://doi.org/10.1615/IntJMedMushrooms.2023051310) | [38305260](https://www.ncbi.nlm.nih.gov/pubmed/38305260) | metadata signals extractable PD data (EC50) |
| `Chen_2014.pdf` | Chen HP et al., Four new sesquiterpenoids from fruiting…, Journal of Asian natural pr… (2014) | pd | 4 | [10.1080/10286020.2014.925451](https://doi.org/10.1080/10286020.2014.925451) | [24974836](https://www.ncbi.nlm.nih.gov/pubmed/24974836) | metadata signals extractable PD data (IC50) |
| `Debnath_2020.pdf` | Debnath S et al., Medicinal Properties of Clitocybe brunn…, International journal of me… (2020) | pd | 4 | [10.1615/IntJMedMushrooms.2020034124](https://doi.org/10.1615/IntJMedMushrooms.2020034124) | [32558502](https://www.ncbi.nlm.nih.gov/pubmed/32558502) | metadata signals extractable PD data (EC50) |
| `Ferri_2026.pdf` | Ferri LGF et al., Cookies Fortified With a Dietary Fiber-…, Journal of food science (2026) | pd | 4 | [10.1111/1750-3841.71593](https://doi.org/10.1111/1750-3841.71593) | [42949991](https://www.ncbi.nlm.nih.gov/pubmed/42949991) | metadata signals extractable PD data (EC50) |
| `Gaur_2016.pdf` | Gaur T et al., Antioxidant Potential of the Giant Mush…, International journal of me… (2016) | pd | 4 | [10.1615/IntJMedMushrooms.v18.i2.40](https://doi.org/10.1615/IntJMedMushrooms.v18.i2.40) | [27279535](https://www.ncbi.nlm.nih.gov/pubmed/27279535) | metadata signals extractable PD data (EC50) |
| `Ghosh_2023.pdf` | Ghosh S et al., Bioactivity Profiling of Infusion, Deco…, International journal of me… (2023) | pd | 4 | [10.1615/IntJMedMushrooms.2022046751](https://doi.org/10.1615/IntJMedMushrooms.2022046751) | [36749054](https://www.ncbi.nlm.nih.gov/pubmed/36749054) | metadata signals extractable PD data (EC50) |
| `Grogan_2003.pdf` | Grogan HM et al., Persistence of the fungicides thiabenda…, Pest management science (2003) | pd | 4 | [10.1002/ps.759](https://doi.org/10.1002/ps.759) | [14620049](https://www.ncbi.nlm.nih.gov/pubmed/14620049) | metadata signals extractable PD data (EC50) |
| `Hokama_1981.pdf` | Hokama Y et al., In vitro inhibition of platelet aggrega…, Research communications in… (1981) | pd | 4 |  | [7196068](https://www.ncbi.nlm.nih.gov/pubmed/7196068) | metadata signals extractable PD data (IC50) |
| `Huang_2011.pdf` | Huang SJ et al., Preparation of culinary-medicinal maita…, International journal of me… (2011) | pd | 4 | [10.1615/intjmedmushr.v13.i1.80](https://doi.org/10.1615/intjmedmushr.v13.i1.80) | [22135905](https://www.ncbi.nlm.nih.gov/pubmed/22135905) | metadata signals extractable PD data (EC50) |
| `Kang_2007.pdf` | Kang HS et al., Cyathusals A, B, and C, antioxidants fr…, Journal of natural products (2007) | pd | 4 | [10.1021/np060637h](https://doi.org/10.1021/np060637h) | [17511503](https://www.ncbi.nlm.nih.gov/pubmed/17511503) | metadata signals extractable PD data (EC50) |
| `Khatua_2017.pdf` | Khatua S et al., Introducing a novel mushroom from mycop…, PloS one (2017) | pd | 4 | [10.1371/journal.pone.0178050](https://doi.org/10.1371/journal.pone.0178050) | [28552988](https://www.ncbi.nlm.nih.gov/pubmed/28552988) | metadata signals extractable PD data (EC50) |
| `Khatua_2021.pdf` | Khatua S et al., An untold story of a novel mushroom fro…, Food & function (2021) | pd | 4 | [10.1039/d1fo00533b](https://doi.org/10.1039/d1fo00533b) | [33928983](https://www.ncbi.nlm.nih.gov/pubmed/33928983) | metadata signals extractable PD data (EC50) |
| `Khatua_2022.pdf` | Khatua S et al., Exploring the Chemical Composition and…, International journal of me… (2022) | pd | 4 | [10.1615/IntJMedMushrooms.2022043758](https://doi.org/10.1615/IntJMedMushrooms.2022043758) | [35695590](https://www.ncbi.nlm.nih.gov/pubmed/35695590) | metadata signals extractable PD data (EC50) |
| `Kimatu_2017.pdf` | Kimatu BM et al., Antioxidant potential of edible mushroo…, Food chemistry (2017) | pd | 4 | [10.1016/j.foodchem.2017.03.030](https://doi.org/10.1016/j.foodchem.2017.03.030) | [28407953](https://www.ncbi.nlm.nih.gov/pubmed/28407953) | metadata signals extractable PD data (EC50) |
| `Krüzselyi_2019.pdf` | Krüzselyi D et al., Isolation and structural elucidation of…, Fitoterapia (2019) | pd | 4 | [10.1016/j.fitote.2019.104180](https://doi.org/10.1016/j.fitote.2019.104180) | [31150766](https://www.ncbi.nlm.nih.gov/pubmed/31150766) | metadata signals extractable PD data (EC50) |
| `Li_2022.pdf` | Li Y et al., Phenolics, Flavonoids Content and Antio…, Chemistry & biodiversity (2022) | pd | 4 | [10.1002/cbdv.202100830](https://doi.org/10.1002/cbdv.202100830) | [34997953](https://www.ncbi.nlm.nih.gov/pubmed/34997953) | metadata signals extractable PD data (EC50) |
| `Lin_2012.pdf` | Lin SY et al., Preparation of Chaga medicinal mushroom…, International journal of me… (2012) | pd | 4 | [10.1615/intjmedmushr.v14.i6.60](https://doi.org/10.1615/intjmedmushr.v14.i6.60) | [23510252](https://www.ncbi.nlm.nih.gov/pubmed/23510252) | metadata signals extractable PD data (EC50) |
| `Liu_2012.pdf` | Liu YT et al., Chemical composition of five wild edibl…, Food and chemical toxicolog… (2012) | pd | 4 | [10.1016/j.fct.2012.01.023](https://doi.org/10.1016/j.fct.2012.01.023) | [22300772](https://www.ncbi.nlm.nih.gov/pubmed/22300772) | metadata signals extractable PD data (EC50) |
| `Liu_2020.pdf` | Liu YM et al., Antioxidant Activities of Selected Medi…, International journal of me… (2020) | pd | 4 | [10.1615/IntJMedMushrooms.2020034161](https://doi.org/10.1615/IntJMedMushrooms.2020034161) | [32558501](https://www.ncbi.nlm.nih.gov/pubmed/32558501) | metadata signals extractable PD data (EC50) |
| `Maity_2014.pdf` | Maity P et al., Structure elucidation and antioxidant p…, International journal of bi… (2014) | pd | 4 | [10.1016/j.ijbiomac.2013.10.040](https://doi.org/10.1016/j.ijbiomac.2013.10.040) | [24189395](https://www.ncbi.nlm.nih.gov/pubmed/24189395) | metadata signals extractable PD data (EC50) |
| `Maity_2021.pdf` | Maity GN et al., Structural features and antioxidant act…, International journal of bi… (2021) | pd | 4 | [10.1016/j.ijbiomac.2020.11.131](https://doi.org/10.1016/j.ijbiomac.2020.11.131) | [33232703](https://www.ncbi.nlm.nih.gov/pubmed/33232703) | metadata signals extractable PD data (EC50) |
| `Miletić_2020.pdf` | Miletić D et al., Turkey Tail Medicinal Mushroom, Tramete…, International journal of me… (2020) | pd | 4 | [10.1615/IntJMedMushrooms.2020035877](https://doi.org/10.1615/IntJMedMushrooms.2020035877) | [33389854](https://www.ncbi.nlm.nih.gov/pubmed/33389854) | metadata signals extractable PD data (EC50) |
| `Mocan_2018.pdf` | Mocan A et al., Chemical composition and bioactive prop…, Food & function (2018) | pd | 4 | [10.1039/c7fo01514c](https://doi.org/10.1039/c7fo01514c) | [29168866](https://www.ncbi.nlm.nih.gov/pubmed/29168866) | metadata signals extractable PD data (EC50) |
| `Naskar_2025.pdf` | Naskar A et al., Taxonomy and Biopharmaceutical Properti…, International journal of me… (2025) | pd | 4 | [10.1615/IntJMedMushrooms.2025058024](https://doi.org/10.1615/IntJMedMushrooms.2025058024) | [40094336](https://www.ncbi.nlm.nih.gov/pubmed/40094336) | metadata signals extractable PD data (EC50) |
| `Nguyen_2023.pdf` | Nguyen TM et al., Antioxidant and Antimicrobial Propertie…, International journal of me… (2023) | pd | 4 | [10.1615/IntJMedMushrooms.2022047243](https://doi.org/10.1615/IntJMedMushrooms.2022047243) | [37017660](https://www.ncbi.nlm.nih.gov/pubmed/37017660) | metadata signals extractable PD data (EC50) |
| `Piljac-Zegarac_2011.pdf` | Piljac-Zegarac J et al., Antioxidant properties of extracts of w…, International journal of me… (2011) | pd | 4 | [10.1615/intjmedmushr.v13.i3.50](https://doi.org/10.1615/intjmedmushr.v13.i3.50) | [22135877](https://www.ncbi.nlm.nih.gov/pubmed/22135877) | metadata signals extractable PD data (EC50) |
| `Piraino_2014.pdf` | Piraino FF et al., Implication of ICP0 translocation and p…, International journal of me… (2014) | pd | 4 | [10.1615/intjmedmushrooms.v16.i6.10](https://doi.org/10.1615/intjmedmushrooms.v16.i6.10) | [25404216](https://www.ncbi.nlm.nih.gov/pubmed/25404216) | metadata signals extractable PD data (EC50) |
| `Prasad_2015.pdf` | Prasad R et al., Antioxidant Capacity and Total Phenolic…, International journal of me… (2015) | pd | 4 | [10.1615/intjmedmushrooms.v17.i10.30](https://doi.org/10.1615/intjmedmushrooms.v17.i10.30) | [26756185](https://www.ncbi.nlm.nih.gov/pubmed/26756185) | metadata signals extractable PD data (EC50) |
| `Shimagami_2023.pdf` | Shimagami M et al., Identification of bolegrevilol B and C…, Bioscience, biotechnology,… (2023) | pd | 4 | [10.1093/bbb/zbad096](https://doi.org/10.1093/bbb/zbad096) | [37458792](https://www.ncbi.nlm.nih.gov/pubmed/37458792) | metadata signals extractable PD data (IC50) |
| `Si-Larbi_2026.pdf` | Si-Larbi A et al., In Vitro Antioxidant and Anti-Inflammat…, International journal of me… (2026) | pd | 4 | [10.1615/IntJMedMushrooms.2025061860](https://doi.org/10.1615/IntJMedMushrooms.2025061860) | [41722109](https://www.ncbi.nlm.nih.gov/pubmed/41722109) | metadata signals extractable PD data (IC50) |
| `Szallasi_1999.pdf` | Szallasi A et al., A non-pungent triprenyl phenol of funga…, British journal of pharmaco… (1999) | pd | 4 | [10.1038/sj.bjp.0702440](https://doi.org/10.1038/sj.bjp.0702440) | [10217528](https://www.ncbi.nlm.nih.gov/pubmed/10217528) | metadata signals extractable PD data (EC50) |
| `Tamrakar_2016.pdf` | Tamrakar S et al., Antioxidative activities of 62 wild mus…, Journal of natural medicines (2016) | pd | 4 | [10.1007/s11418-016-1013-1](https://doi.org/10.1007/s11418-016-1013-1) | [27262299](https://www.ncbi.nlm.nih.gov/pubmed/27262299) | metadata signals extractable PD data (EC50) |
| `Tsai_2014.pdf` | Tsai SY et al., Enhancement of antioxidant properties a…, International journal of me… (2014) | pd | 4 | [10.1615/intjmedmushr.v16.i2.40](https://doi.org/10.1615/intjmedmushr.v16.i2.40) | [24941035](https://www.ncbi.nlm.nih.gov/pubmed/24941035) | metadata signals extractable PD data (EC50) |
| `Wagle_2019.pdf` | Wagle A et al., Identifying an isoflavone from the root…, Food chemistry (2019) | pd | 4 | [10.1016/j.foodchem.2018.10.008](https://doi.org/10.1016/j.foodchem.2018.10.008) | [30409609](https://www.ncbi.nlm.nih.gov/pubmed/30409609) | metadata signals extractable PD data (IC50) |
| `Witkowska_2011.pdf` | Witkowska AM et al., Comparative study of wild edible mushro…, International journal of me… (2011) | pd | 4 | [10.1615/intjmedmushr.v13.i4.30](https://doi.org/10.1615/intjmedmushr.v13.i4.30) | [22164763](https://www.ncbi.nlm.nih.gov/pubmed/22164763) | metadata signals extractable PD data (EC50) |
| `Woldegiorgis_2014.pdf` | Woldegiorgis AZ et al., Antioxidant property of edible mushroom…, Food chemistry (2014) | pd | 4 | [10.1016/j.foodchem.2014.02.014](https://doi.org/10.1016/j.foodchem.2014.02.014) | [24679748](https://www.ncbi.nlm.nih.gov/pubmed/24679748) | metadata signals extractable PD data (EC50) |
| `Wu_2024.pdf` | Wu S et al., Cuparene-type sesquiterpenes with neuro…, Fitoterapia (2024) | pd | 4 | [10.1016/j.fitote.2024.106235](https://doi.org/10.1016/j.fitote.2024.106235) | [39321853](https://www.ncbi.nlm.nih.gov/pubmed/39321853) | metadata signals extractable PD data (EC50) |
| `Yadav_2026.pdf` | Yadav P et al., Estimation of Bioactivity of the Golden…, International journal of me… (2026) | pd | 4 | [10.1615/IntJMedMushrooms.2026066503](https://doi.org/10.1615/IntJMedMushrooms.2026066503) | [42962182](https://www.ncbi.nlm.nih.gov/pubmed/42962182) | metadata signals extractable PD data (EC50) |
| `Zhu_2018.pdf` | Zhu H et al., Preparation, characterization and antio…, International journal of bi… (2018) | pd | 4 | [10.1016/j.ijbiomac.2018.01.196](https://doi.org/10.1016/j.ijbiomac.2018.01.196) | [29428383](https://www.ncbi.nlm.nih.gov/pubmed/29428383) | metadata signals extractable PD data (EC50) |
| `de_2020.pdf` | de Matos AFIM et al., Nematocidal Effect of Oyster Culinary-M…, International journal of me… (2020) | pd | 4 | [10.1615/IntJMedMushrooms.2020036364](https://doi.org/10.1615/IntJMedMushrooms.2020036364) | [33426840](https://www.ncbi.nlm.nih.gov/pubmed/33426840) | metadata signals extractable PD data (EC50) |
| `Ahmed_2020.pdf` | Ahmed MAI et al., Hazardous effects of octopamine recepto…, Chemosphere (2020) | pgx | 8 | [10.1016/j.chemosphere.2020.126629](https://doi.org/10.1016/j.chemosphere.2020.126629) | [32283422](https://www.ncbi.nlm.nih.gov/pubmed/32283422) | metadata signals extractable PGX data (Cyp9f2, PK/PD-context) |

<sub>queue written 2026-12-14 06:38 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdullah_2016 | irrelevant | 0 | 0 | no_text gate: only 128 chars of text extracted (&lt; 400) |
| popPK | Acharya_2019 | irrelevant | 0 | 0 | no_text gate: only 140 chars of text extracted (&lt; 400) |
| PGx | Ahmed_2020 | not_relevant | 0 | 0 | The paper studies Drosophila melanogaster and octopamine, not field_mushroom pharmacogenomics. |
| PGx | Ahmed_2026 | not_relevant | 0 | 0 | The paper investigates the molecular mechanisms of Ganoderma lucidum compounds against cancer targets using in silico methods and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Al-Ansari_2020 | irrelevant | 0 | 0 | The paper describes the synthesis and antimicrobial/anticancer properties of silver nanoparticles derived from Ganoderma lucidum, not the pharmacokinetics of the mushroom itself. |
| popPK | Amer_2025 | irrelevant | 0 | 0 | The paper is a review on peptide delivery and does not study the drug 'field_mushroom' or report its pharmacokinetic parameters. |
| popPK | Aprotosoaie_2017 | irrelevant | 0 | 0 | The study investigates the antioxidant and antigenotoxic properties of a mushroom extract in vitro, not the pharmacokinetics of a drug. |
| popPK | Asatiani_2007 | irrelevant | 0 | 0 | The paper reports in-vitro free-radical scavenging activity of mushroom extracts, not pharmacokinetic parameters. |
| popPK | Azeem_2020 | irrelevant | 0 | 0 | The study is an in-vitro antioxidant efficacy assessment of medicinal mushrooms, not a pharmacokinetic study of a drug named field_mushroom. |
| popPK | Banu_2026 | irrelevant | 0 | 0 | The paper is an in-silico study on phytocompounds from Mikania cordata targeting HMG-CoA reductase and does not report pharmacokinetic parameters for field_mushroom. |
| popPK | Barros_2007 | irrelevant | 0 | 0 | The paper investigates the antioxidant activity and chemical composition of the mushroom Lactarius piperatus, not the pharmacokinetics of a drug. |
| PGx | Bartolini_2023 | not_relevant | 0 | 0 | The paper studies the transcriptomic effects of vitamin D formulations on liver cells, not the pharmacokinetics or pharmacodynamics of field_mushroom. |
| popPK | Basak_2024 | irrelevant | 0 | 0 | The paper describes the myco-chemical characterization and in-vitro pharmacological evaluation (antioxidant, antimicrobial, anticancer) of a mushroom extract, containing no pharmacokinetic data. |
| popPK | Benkherouf_2019 | irrelevant | 0 | 0 | The paper is a receptor binding and electrophysiology study of muscimol (a mushroom toxin) on GABA receptors, not a pharmacokinetic study of a drug named "field_mushroom". |
| PGx | Bennett_2022 | not_relevant | 0 | 0 | The paper studies microbial ecology and gene distribution in hot springs, not pharmacogenomics or drug pharmacokinetics. |
| popPK | Bera_2025 | irrelevant | 0 | 0 | The study is an in-vitro investigation of the antioxidant and anticancer properties of a mushroom extract, containing no pharmacokinetic data for a specific drug. |
| PGx | Bera_2025 | not_relevant | 0 | 0 | The paper investigates the chemical composition and anticancer activity of a mushroom extract in cell lines, but does not report any pharmacogenomic effects (gene variant impact) on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Bernardo_2021 | irrelevant | 0 | 0 | The paper is an in-vitro study on plant extracts (Trichilia catigua and Turnera diffusa) and does not involve the drug field_mushroom or any pharmacokinetic parameters. |
| popPK | Bird_2024 | irrelevant | 0 | 0 | The paper is a computational neuroscience study on pattern separation in neural circuits and contains no pharmacokinetic data for field_mushroom. |
| popPK | Biswas_2024 | irrelevant | 0 | 0 | no_text gate: only 199 chars of text extracted (&lt; 400) |
| popPK | Brugnari_2018 | irrelevant | 0 | 0 | The study evaluates antioxidant properties and cytotoxicity of a mushroom extract in vitro, not the pharmacokinetics of a drug. |
| popPK | Cabuhat_2026 | irrelevant | 0 | 0 | The paper is a scientometric/bibliometric review of Pleurotus research and does not report any pharmacokinetic parameters or quantitative disposition data. |
| popPK | Chan_2015 | irrelevant | 0 | 0 | The study is an in-vitro investigation of antioxidant and anti-inflammatory properties in cell lines, containing no pharmacokinetic data. |
| popPK | Chen_2024 | irrelevant | 0 | 0 | The paper is a study on fungicide efficacy and residue analysis in mushrooms, not a pharmacokinetic study of a drug. |
| popPK | Chhetri_2021 | irrelevant | 0 | 0 | The paper is a computational study on azo imidazole derivatives for SARS-CoV-2, not a pharmacokinetic study of field_mushroom. |
| popPK | Chiang_2015 | irrelevant | 0 | 0 | The paper describes in-vitro antioxidant and anti-inflammatory properties of mushroom fermented products, not pharmacokinetic parameters. |
| popPK | Chong_2026 | irrelevant | 0 | 0 | The paper investigates the cosmeceutical potential (antioxidant, anti-tyrosinase, SPF) of plant extracts, not the pharmacokinetics of a drug named field_mushroom. |
| PGx | Choudhuri_2020 | not_relevant | 0 | 0 | The paper discusses OATP transporters and mentions phalloidin (a mushroom toxin) only as an example of a toxicant transported by these proteins, but it does not report any pharmacogenomic effects on the PK/PD of field_mushroom. |
| PGx | Chung_2013 | not_relevant | 0 | 0 | The paper describes the pharmacological mechanism of a tyrosinase inhibitor (MHY-794) and does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Daku_2025 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects (airway smooth muscle relaxation) of mushroom polysaccharides in an in vitro model, not the pharmacokinetic parameters of the drug field_mushroom. |
| popPK | Davidson_2024 | irrelevant | 0 | 0 | The paper is a review of dopamine networks in Drosophila mushroom bodies (neural structures) and contains no pharmacokinetic data for the drug field_mushroom. |
| popPK | Debnath_2020 | irrelevant | 0 | 0 | no_text gate: only 77 chars of text extracted (&lt; 400) |
| popPK | Dehghani_2019 | irrelevant | 0 | 0 | The paper describes in vitro tyrosinase inhibition and molecular docking, not the pharmacokinetics of a drug. |
| PGx | Deneubourg_2025 | not_relevant | 0 | 0 | The paper investigates the role of the EPG5 gene in autophagy and epilepsy in Drosophila and humans, with no mention of field_mushroom or any pharmacokinetic/pharmacodynamic parameters. |
| popPK | El-Maradny_2025 | irrelevant | 0 | 0 | The paper investigates the prebiotic and antioxidant properties of mushroom extracts in vitro, not the pharmacokinetics of a drug. |
| PGx | El_2005 | not_relevant | 0 | 0 | The paper investigates the antimutagenic and antioxidant effects of mushroom extracts on DNA damage and CYP1A activity, but does not report pharmacogenomic effects on the PK or PD parameters of the mushroom itself as a drug. |
| popPK | Erbiai_2023 | irrelevant | 0 | 0 | The paper is a chemical characterization and antioxidant activity study of wild mushrooms, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Erbiai_2025 | irrelevant | 0 | 0 | The paper is a phytochemical and in-vitro pharmacological study (antioxidant/antimicrobial) of Fomes fomentarius, containing no pharmacokinetic data. |
| popPK | Etinosa_2026 | irrelevant | 0 | 0 | The paper is a review on functional biomaterials for cancer drug delivery and does not report pharmacokinetic parameters for the drug field_mushroom. |
| PGx | Ewunkem_2026 | not_relevant | 0 | 0 | The paper studies bacterial resistance to silver nanoparticles and does not involve human pharmacogenomics or the drug field_mushroom. |
| popPK | Faulstich_1985 | irrelevant | 1 | 0 | The study reports toxicokinetic parameters for amatoxins (mushroom toxins) in dogs, not for the drug field_mushroom itself. |
| PGx | Felegyi_2023 | not_relevant | 0 | 0 | The paper reports the isolation of compounds from a mushroom and their in vitro antiproliferative and P-gp inhibitory effects on cancer cells, but does not report a pharmacogenomic effect on the PK or PD of a drug. |
| popPK | Ferri_2026 | irrelevant | 0 | 0 | no_text gate: only 89 chars of text extracted (&lt; 400) |
| popPK | Francisco_2018 | irrelevant | 0 | 0 | The paper studies the functionalization of yogurt with mushroom extracts and reports antioxidant activity (EC50), not pharmacokinetic parameters. |
| popPK | Gaur_2016 | irrelevant | 0 | 0 | no_text gate: only 120 chars of text extracted (&lt; 400) |
| popPK | Ghosh_2023 | irrelevant | 0 | 0 | The study is an in-vitro analysis of antioxidant and cytotoxic activity of mushroom teas, containing no pharmacokinetic parameters. |
| popPK | Ghosh_2023_2 | irrelevant | 0 | 0 | The study reports in-vitro bioactivity and chemical composition of mushroom extracts, not pharmacokinetic parameters. |
| PGx | Gou_2022 | not_relevant | 0 | 0 | The paper investigates the mechanism of a mushroom polysaccharide enhancing drug sensitivity in cancer cells, not the pharmacogenomics of the mushroom itself. |
| popPK | Greenin-Whitehead_2025 | irrelevant | 0 | 0 | The paper is a neuroscience study on Drosophila ion channels and has no relation to the pharmacokinetics of field_mushroom. |
| popPK | Grogan_2003 | irrelevant | 0 | 0 | no_text gate: only 98 chars of text extracted (&lt; 400) |
| popPK | Guedj_2012 | irrelevant | 0 | 0 | The paper studies the antiviral kinetics of silibinin against HCV, not the pharmacokinetics of field_mushroom. |
| popPK | Gugleva_2025 | irrelevant | 0 | 0 | The paper describes the formulation and in vitro characterization of thermosensitive niosomes for daunorubicin, not the pharmacokinetics of field_mushroom. |
| popPK | Haagensen_2015 | irrelevant | 0 | 0 | The study is an in vitro PK/PD simulation of meropenem, not a pharmacokinetic study of field_mushroom. |
| popPK | Hong_2012 | irrelevant | 0 | 0 | The paper describes the isolation of compounds from a mushroom and their in vitro receptor activity, not the pharmacokinetics of the mushroom itself. |
| popPK | Hu_2009 | irrelevant | 0 | 0 | The study investigates antioxidant and antiproliferative activities of mushroom extracts in vitro, not pharmacokinetic parameters. |
| popPK | Huang_2011 | irrelevant | 0 | 0 | no_text gate: only 164 chars of text extracted (&lt; 400) |
| popPK | Huang_2012 | irrelevant | 0 | 0 | The paper studies the antimelanogenic and antioxidant activities of essential oil from Acorus macrospadiceus, not the pharmacokinetics of field_mushroom. |
| popPK | Huang_2017 | irrelevant | 0 | 0 | The paper is a food science study on the fermentation of grains by Cordyceps militaris and the effect of UVB irradiation on bioactive component content, not a pharmacokinetic study. |
| popPK | Huang_2018 | irrelevant | 0 | 0 | The paper reports in-vitro enzyme inhibition (alpha-glucosidase) and compound isolation, not pharmacokinetic parameters (CL, V, ka, etc.) for the mushroom or its compounds. |
| popPK | Huang_2024 | irrelevant | 0 | 0 | The paper focuses on the optimization of liquid fermentation media and in vitro antioxidant/anti-cancer assays for Sanghuangporus vaninii, containing no pharmacokinetic data. |
| popPK | Huanood_2024 | irrelevant | 0 | 0 | The study focuses on the in vitro screening of mushroom extracts for amyloid beta aggregation inhibition and does not report any pharmacokinetic parameters for field_mushroom. |
| PGx | Ilie_2019 | not_relevant | 0 | 0 | The paper describes a genetic variant in SLC9A6 causing Christianson Syndrome and neuronal atrophy, not a pharmacogenomic effect on the PK/PD of a drug named field_mushroom. |
| popPK | Islam_2022 | irrelevant | 0 | 0 | The paper is a review on immune system strengthening and dietary supplements for COVID-19, containing no pharmacokinetic data for field_mushroom. |
| popPK | Jaster_2025 | irrelevant | 0 | 0 | The study investigates the behavioral and neural mechanisms of psilocybin and oxycodone in mice, not the pharmacokinetics of field_mushroom. |
| PGx | Kamhi_2016 | not_relevant | 0 | 0 | The paper studies brain evolution and metabolic costs in ants, not pharmacogenomics or drug pharmacokinetics. |
| popPK | Kang_2007 | irrelevant | 0 | 0 | The paper reports in-vitro antioxidant activity (EC50) of compounds isolated from a mushroom, not pharmacokinetic parameters for a drug. |
| popPK | Karunarathna_2025 | irrelevant | 0 | 0 | The paper is a review of the antimicrobial properties and mechanisms of action of Ganoderma mushrooms, containing no pharmacokinetic data or disposition parameters. |
| popPK | Khatua_2015 | irrelevant | 0 | 0 | The paper is a taxonomic and phytochemical study of the mushroom Russula senecis, reporting no pharmacokinetic parameters. |
| popPK | Khatua_2017 | irrelevant | 0 | 0 | The paper describes the identification of a novel mushroom species and in vitro/in cellulo assays of its extract, containing no pharmacokinetic data. |
| popPK | Khatua_2018 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of antioxidant and immune-stimulatory properties of a mushroom polysaccharide, containing no pharmacokinetic parameters. |
| popPK | Khatua_2019 | irrelevant | 0 | 0 | The paper describes the chemical composition and in-vitro biological activities (antioxidant, antibacterial, anticancer) of a mushroom extract, but contains no pharmacokinetic data. |
| popPK | Khatua_2021 | irrelevant | 0 | 0 | The paper describes in-vitro immunological and antioxidant effects of mushroom polysaccharides, not pharmacokinetic parameters. |
| popPK | Khatua_2021_2 | irrelevant | 0 | 0 | no_text gate: only 115 chars of text extracted (&lt; 400) |
| popPK | Khatua_2022 | irrelevant | 0 | 0 | no_text gate: only 165 chars of text extracted (&lt; 400) |
| popPK | Khatua_2024 | irrelevant | 0 | 0 | The study focuses on the antioxidant and immunomodulatory properties of a mushroom polysaccharide in vitro, with no pharmacokinetic parameters reported. |
| popPK | Kimatu_2017 | irrelevant | 0 | 0 | The paper investigates the antioxidant properties of mushroom protein hydrolysates in vitro and does not report any pharmacokinetic parameters for a drug. |
| popPK | Klaus_2013 | irrelevant | 0 | 0 | The study investigates antioxidant activity and composition of mushroom extracts in vitro, not pharmacokinetic parameters. |
| popPK | Klaus_2021 | irrelevant | 0 | 0 | The study reports in vitro biological activities (antioxidant, antifungal, cytotoxic) of mushroom extracts, not pharmacokinetic parameters. |
| popPK | Koo_2011 | irrelevant | 0 | 0 | The paper is a soil science study on arsenic phytotoxicity in lettuce and contains no pharmacokinetic data for field_mushroom. |
| popPK | Kozarski_2015 | irrelevant | 0 | 0 | The study reports in vitro antioxidant, cytotoxic, and antimicrobial properties of a mushroom extract, not pharmacokinetic parameters. |
| popPK | Krüzselyi_2019 | irrelevant | 0 | 0 | The paper describes the isolation and structural elucidation of a chemical compound from a mushroom, not the pharmacokinetics of the mushroom itself. |
| popPK | Kumar_2017 | irrelevant | 0 | 0 | The paper is a chemical and bioactive profiling study of coral mushrooms, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Kumar_2024 | irrelevant | 0 | 0 | The paper is an in-silico molecular docking and dynamics study of phytochemicals targeting furin protease for COVID-19, containing no pharmacokinetic data for field_mushroom. |
| popPK | Leibovitzh_2025 | irrelevant | 0 | 0 | The study is a clinical trial assessing the efficacy of a mushroom-based prebiotic supplement on Crohn's disease and microbiome composition, not a pharmacokinetic study of a drug. |
| popPK | Leva_2024 | irrelevant | 0 | 0 | The paper describes finite-element modeling of neuron/electrode interfaces and is unrelated to the pharmacokinetics of field_mushroom. |
| popPK | Li_2012 | irrelevant | 0 | 0 | The paper reports in-vitro antioxidant and cytotoxicity assays for mushroom extracts, not pharmacokinetic parameters. |
| popPK | Li_2014_2 | irrelevant | 0 | 0 | The paper reports on the isolation of sterol fatty acid esters and their in-vitro PPAR transactivational effects, containing no pharmacokinetic data. |
| popPK | Li_2015 | irrelevant | 0 | 0 | The paper reports in vitro antioxidant activities and in vivo anti-hypoxic effects (survival time, BUN, glycogen) of mushroom extracts, but contains no pharmacokinetic parameters (CL, V, ka, etc.). |
| PGx | Li_2020 | not_relevant | 0 | 0 | The paper studies the transcriptome of a grass species (Pennisetum giganteum) under cold stress, not the pharmacogenomics of a drug. |
| popPK | Li_2022 | irrelevant | 0 | 0 | The paper analyzes the chemical composition (phenolics, flavonoids) and antioxidant activity of the mushroom, not its pharmacokinetic parameters. |
| popPK | Lin_2012 | irrelevant | 0 | 0 | no_text gate: only 151 chars of text extracted (&lt; 400) |
| PGx | Lin_2026 | not_relevant | 0 | 0 | The paper studies the effect of a mushroom byproduct on fish survival and metabolism, not the pharmacogenomics of a drug. |
| popPK | Liu_2012 | irrelevant | 0 | 0 | no_text gate: only 134 chars of text extracted (&lt; 400) |
| popPK | Liu_2020 | irrelevant | 0 | 0 | The paper studies antioxidant activities of mushroom extracts, not the pharmacokinetics of a drug. |
| popPK | Luca_2024 | irrelevant | 0 | 0 | The paper describes the preparation and characterization of macroalgae-based hydrogels for drug delivery (ibuprofen) and tissue engineering, containing no pharmacokinetic data for field_mushroom. |
| PGx | Luhur_2014 | not_relevant | 0 | 0 | The paper discusses Drosophila neurodevelopment and microRNA pathways, not pharmacogenomics of field_mushroom. |
| popPK | Macáková_2009 | irrelevant | 0 | 0 | The paper reports in vitro antioxidant activity (DPPH scavenging) of mushroom extracts, not pharmacokinetic parameters. |
| popPK | Macáková_2010 | irrelevant | 0 | 0 | The study reports in-vitro antioxidant activity (DPPH scavenging) of mushroom extracts, not pharmacokinetic parameters. |
| popPK | Maity_2014 | irrelevant | 0 | 0 | The paper describes the chemical structure and antioxidant properties of a mushroom polysaccharide, not the pharmacokinetics of the drug field_mushroom. |
| popPK | Maity_2021 | irrelevant | 0 | 0 | The paper describes the structural characterization and in vitro antioxidant activity of a mushroom polysaccharide, containing no pharmacokinetic data. |
| popPK | Mallard_2019 | irrelevant | 0 | 0 | The study is an in-vitro immunological analysis of mushroom extracts on human macrophages and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for field_mushroom. |
| PGx | Mao_2004 | not_relevant | 0 | 0 | The paper studies Drosophila genetics and memory, not the pharmacokinetics or pharmacodynamics of the field mushroom. |
| popPK | Marchal_2019 | irrelevant | 0 | 0 | The paper is a behavioral study on honeybee learning and memory, not a pharmacokinetic study of field_mushroom. |
| popPK | Marrassini_2026 | irrelevant | 0 | 0 | The study is an in-vitro investigation of the antioxidant and tyrosinase inhibitory properties of a plant extract, not a pharmacokinetic study of a drug. |
| popPK | Marín-Benito_2020 | irrelevant | 0 | 0 | The paper studies the environmental dissipation of herbicides (chlorotoluron and flufenacet) in soil, not the pharmacokinetics of the drug field_mushroom. |
| PGx | Meneses_2023 | not_relevant | 0 | 0 | The paper is a toxicity study of a mushroom extract in rats and does not report pharmacogenomic effects on PK or PD parameters. |
| popPK | Miletić_2020 | irrelevant | 0 | 0 | The paper reports in-vitro antioxidative activity and chemical composition of mushroom exopolysaccharides, not pharmacokinetic parameters. |
| popPK | Mocan_2018 | irrelevant | 0 | 0 | no_text gate: only 132 chars of text extracted (&lt; 400) |
| popPK | Moccia_2020 | irrelevant | 0 | 0 | The paper investigates pecan nut shell extract for food packaging and antioxidant properties, not the pharmacokinetics of field_mushroom. |
| PGx | Morales-Martínez_2026 | not_relevant | 0 | 0 | The paper investigates the molecular binding of a mushroom compound to a protein target, not the effect of a human gene variant on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Muñoz-Castiblanco_2022 | irrelevant | 0 | 0 | The paper describes the extraction, chemical characterization, and in-vitro antioxidant activity of mushroom polysaccharides, containing no pharmacokinetic data. |
| popPK | Naskar_2025 | irrelevant | 0 | 0 | The paper is a taxonomic and in-vitro study of a mushroom variety, reporting no pharmacokinetic parameters for a drug. |
| popPK | Nataraj_2022 | irrelevant | 0 | 0 | The paper reports in vitro antioxidant and structural characterization of mushroom polysaccharides, not pharmacokinetic parameters. |
| popPK | Nguyen_2023 | irrelevant | 0 | 0 | The study evaluates antioxidant and antimicrobial properties of mushroom extracts, not pharmacokinetic parameters. |
| popPK | Niu_2016 | irrelevant | 0 | 0 | The paper describes the synthesis and bioactivity of chalcone derivatives on tyrosinase and melanin synthesis, not the pharmacokinetics of field_mushroom. |
| popPK | OShea_1998 | irrelevant | 0 | 0 | The paper describes the neuroanatomy of locust mushroom bodies and nitric oxide signaling, not the pharmacokinetics of the drug field_mushroom. |
| PGx | Olivares_2023 | not_relevant | 0 | 0 | The paper studies Drosophila melanogaster (fruit flies) and the term "mushroom body" refers to a brain structure, not the drug field_mushroom. |
| popPK | Oliveira_2025 | irrelevant | 0 | 0 | The paper is a natural product isolation and in vitro antiparasitic activity study, containing no pharmacokinetic data for the mushroom or its compounds. |
| PGx | Olsen_2015 | not_relevant | 0 | 0 | The paper discusses microbial genomics and light adaptation in Synechococcus, not pharmacogenomics or drug PK/PD. |
| popPK | Pahila_2019 | irrelevant | 0 | 0 | The study is an in-vitro investigation of antioxidant properties and lipid oxidation stability, not a pharmacokinetic study. |
| popPK | Pavić_2024 | irrelevant | 0 | 0 | The paper describes the green synthesis and antibacterial characterization of silver nanoparticles using Fomes fomentarius extract, containing no pharmacokinetic data. |
| popPK | Pawlak_2021 | irrelevant | 0 | 0 | The paper describes a surgical technique for inguinal hernia reduction and is not a pharmacokinetic study of field_mushroom. |
| popPK | Piljac-Zegarac_2011 | irrelevant | 0 | 0 | The paper reports antioxidant properties and phenolic content of mushroom extracts, not pharmacokinetic parameters. |
| popPK | Pineda-Alegría_2024 | irrelevant | 0 | 0 | The paper is a metabolomic study identifying nematocidal compounds in mushrooms, not a pharmacokinetic study of a drug. |
| popPK | Piraino_2014 | irrelevant | 0 | 0 | no_text gate: only 172 chars of text extracted (&lt; 400) |
| popPK | Popowska_2026 | irrelevant | 0 | 0 | The paper is an in-vitro study on the phenolic composition and enzyme inhibition of Quercus acorns, containing no pharmacokinetic data for field_mushroom. |
| popPK | Potduang_2006 | irrelevant | 0 | 0 | The paper reports in-vitro biological activities (cytotoxicity, antioxidant, antimicrobial) of a plant extract, not pharmacokinetic parameters for a drug. |
| popPK | Potocnik_2009 | irrelevant | 0 | 0 | The study is an in vitro toxicity assessment of fungicides on mushroom pathogens and is not a pharmacokinetic study of the drug field_mushroom. |
| popPK | Prasad_2015 | irrelevant | 0 | 0 | no_text gate: only 156 chars of text extracted (&lt; 400) |
| popPK | Raclariu-Manolică_2023 | irrelevant | 0 | 0 | The paper is a quality control and authentication study of milk thistle (Silybum marianum) using metabolomics and DNA metabarcoding, not a pharmacokinetic study of field_mushroom. |
| popPK | Radukic_2026 | irrelevant | 0 | 0 | The paper is a neurobiological study of alprazolam withdrawal in rats, not a pharmacokinetic study of field_mushroom. |
| popPK | Reis_2011 | irrelevant | 0 | 0 | The paper is a chemical analysis of biomolecules (sugars, fatty acids, antioxidants) in wild mushrooms, not a pharmacokinetic study. |
| popPK | Ryu_2008 | irrelevant | 0 | 0 | The paper describes the in vitro tyrosinase inhibitory activity of kurarinol, not the pharmacokinetics of field_mushroom. |
| popPK | Santos_2023 | irrelevant | 0 | 0 | The paper describes the development of a photoelectrochemical biosensor using mushroom lectins for lactose detection, not a pharmacokinetic study of a drug. |
| PGx | Schafhauser_2022 | not_relevant | 0 | 0 | The paper describes the genome assembly of a fungus that produces a drug precursor, not the pharmacogenomics of a drug's effect in humans. |
| popPK | Schlenstedt_2006 | irrelevant | 0 | 0 | The paper characterizes a serotonin receptor in honeybees and does not report pharmacokinetic parameters for the drug field_mushroom. |
| popPK | Shady_2025 | irrelevant | 0 | 0 | The study is an in-vitro assessment of antimicrobial, antitumor, and antioxidant properties of a mushroom extract, containing no pharmacokinetic data. |
| PGx | Shan_2025 | not_relevant | 0 | 0 | The paper is a study protocol for a clinical trial on mushroom efficacy for cognitive decline and does not report pharmacogenomic effects on PK/PD parameters. |
| PGx | Shen_2024 | not_relevant | 0 | 0 | The paper focuses on the genetics of fruiting body development in the fungus Lentinula edodes, not on pharmacogenomics or drug pharmacokinetics/pharmacodynamics. |
| PGx | Shen_2026 | not_relevant | 0 | 0 | The paper reports a genome assembly of a fungus (Naematelia sinensis) and does not discuss pharmacogenomics or pharmacokinetics of field_mushroom. |
| popPK | Shenoy_2026 | irrelevant | 0 | 0 | The study is an in silico analysis of ergosterol (a fungal sterol) and cholesterol, not a pharmacokinetic study of the drug field_mushroom. |
| popPK | Shimagami_2023 | irrelevant | 0 | 0 | The study focuses on the isolation and in-vitro antioxidant activity of compounds from a mushroom, not on the pharmacokinetics of the mushroom itself. |
| popPK | Shimokawa_2008 | irrelevant | 0 | 0 | The paper describes the structural elucidation and biological activity (fat accumulation inhibition) of a compound from a mushroom, not the pharmacokinetics of the mushroom itself. |
| popPK | Si-Larbi_2026 | irrelevant | 0 | 0 | no_text gate: only 159 chars of text extracted (&lt; 400) |
| PGx | Sliva_2012 | not_relevant | 0 | 0 | The study investigates the chemopreventive effects of Ganoderma lucidum in mice and does not report any pharmacogenomic effects (gene variants) on pharmacokinetic or pharmacodynamic parameters. |
| PGx | Smirnov_2006 | not_relevant | 0 | 0 | The paper studies the effect of a genetic mutation on neuronal activity in honey bees, not the pharmacokinetics or pharmacodynamics of a drug called field_mushroom. |
| popPK | Stanoiu_2025 | irrelevant | 0 | 0 | The paper is a chemical profiling and in vitro biological activity study of Inonotus obliquus (Chaga mushroom) extracts and encapsulation systems, containing no pharmacokinetic data or disposition parameters. |
| PGx | Swenie_2024 | not_relevant | 0 | 0 | The paper focuses on fungal taxonomy and genetic diversity using sequencing methods, with no mention of pharmacokinetics, pharmacodynamics, or drug response. |
| popPK | Szallasi_1999 | irrelevant | 0 | 0 | The paper describes the pharmacological mechanism of a fungal compound (scutigeral) on vanilloid receptors, not the pharmacokinetics of the drug field_mushroom. |
| popPK | Tabibzadeh_2022 | irrelevant | 0 | 0 | The paper is a study on the optimization of exopolysaccharide production and in-vitro biological activity of Hericium coralloides, containing no pharmacokinetic data. |
| popPK | Tajalli_2015 | irrelevant | 0 | 0 | The paper is an in-vitro study on the antioxidant capacity of mushroom extracts and does not report any pharmacokinetic parameters. |
| popPK | Talath_2026 | irrelevant | 0 | 0 | The paper is a review of natural supplements (curcumin, quercetin, etc.) in breast cancer and does not report pharmacokinetic parameters for field_mushroom. |
| popPK | Tamrakar_2016 | irrelevant | 0 | 0 | no_text gate: only 106 chars of text extracted (&lt; 400) |
| PGx | Teke_2018 | not_relevant | 0 | 0 | The paper is an ethnomycological study documenting traditional knowledge of mushrooms and contains no pharmacogenomic or pharmacokinetic data. |
| popPK | Thaoboonruang_2026 | relevant | 10 | 0 | The paper describes a PBPK model for psilocybin/psilocin (field_mushroom) in humans, but the specific numeric parameter values (CL, V, etc.) are not present in the provided abstract text. |
| popPK | Thia_2020 | irrelevant | 0 | 0 | The study focuses on the ecotoxicity and tyrosinase inhibition of benzophenone UV filters, not the pharmacokinetics of the drug field_mushroom. |
| PGx | Thiel_2016 | not_relevant | 0 | 0 | The paper describes microbial diversity in a hot spring and does not involve pharmacogenomics or the drug field_mushroom. |
| popPK | Toledo_2016 | irrelevant | 0 | 0 | The paper is a chemical composition and antioxidant analysis of wild edible mushrooms, not a pharmacokinetic study. |
| popPK | Tsai_2014 | irrelevant | 0 | 0 | no_text gate: only 188 chars of text extracted (&lt; 400) |
| PGx | Tuncer_2026 | not_relevant | 0 | 0 | The paper reports clinical efficacy of a mushroom-based gel on HPV clearance but contains no pharmacogenomic analysis or data on how genetic variants affect PK/PD parameters. |
| popPK | Törős_2025 | irrelevant | 0 | 0 | The paper is a review of the Maillard reaction and carbon nanodots in food science, containing no pharmacokinetic data for field_mushroom. |
| popPK | Vamanu_2013 | irrelevant | 0 | 0 | The study investigates in vitro antioxidant and antimicrobial activities of mushroom extracts, not the pharmacokinetics of a drug. |
| popPK | Ventura_2020 | irrelevant | 0 | 0 | The study investigates the toxicity of phenolic compounds to a bioluminescent fungus, not the pharmacokinetics of a drug. |
| popPK | Verzi_2009 | irrelevant | 0 | 0 | The paper describes a mathematical model of dendritic spine morphology in neuroscience, not the pharmacokinetics of the drug field_mushroom. |
| popPK | Vunduk_2015 | irrelevant | 0 | 0 | The study reports in-vitro pharmacological activities (antioxidant, antimicrobial, cytotoxic) of mushroom extracts, not pharmacokinetic parameters. |
| popPK | Wachten_2006 | irrelevant | 0 | 0 | The paper describes the molecular identification of an adenylyl cyclase in honeybees and contains no pharmacokinetic data for field_mushroom. |
| popPK | Wang_2014 | irrelevant | 0 | 0 | The study reports in-vitro enzyme inhibition (IC50, Ki) and antioxidant activity of mushroom compounds, not pharmacokinetic parameters. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The paper is an in-silico study of SARS-CoV-2 3CLpro inhibitors (Nirmatrelvir, etc.) and contains no pharmacokinetic data for field_mushroom. |
| PGx | Wang_2026 | not_relevant | 0 | 0 | The paper focuses on the optimization of protoplast preparation and the development of a high-yield mutant of Grifola frondosa for protein production, not on pharmacogenomic effects on PK/PD parameters. |
| popPK | Wang_2026_2 | irrelevant | 0 | 0 | The paper is a mechanistic study on the antifungal activity of volatile organic compounds (specifically 1-octen-3-ol) against a plant pathogen, not a pharmacokinetic study of a drug. |
| popPK | Witkowska_2011 | irrelevant | 0 | 0 | The study analyzes antioxidant properties of wild mushrooms, not the pharmacokinetics of a drug. |
| popPK | Woldegiorgis_2014 | irrelevant | 0 | 0 | no_text gate: only 64 chars of text extracted (&lt; 400) |
| popPK | Wu_2024 | irrelevant | 0 | 0 | The paper reports in vitro neuroprotective activity of mushroom metabolites, not pharmacokinetic parameters for the mushroom itself. |
| popPK | Xiao_2012 | irrelevant | 0 | 0 | The paper investigates the antioxidant and immunoenhancing activities of Cordyceps taii polysaccharides in mice, not the pharmacokinetics of a drug named field_mushroom. |
| popPK | Xie_2005 | irrelevant | 0 | 0 | The paper describes the isolation and in-vitro antioxidant activity of a compound from a mushroom, not the pharmacokinetics of the mushroom itself. |
| popPK | Xie_2024 | irrelevant | 0 | 0 | The paper is a mycological study describing a new fungal pathogen (Hypomyces cornea) and its sensitivity to fungicides, containing no pharmacokinetic data for the drug field_mushroom. |
| popPK | Yadav_2026 | irrelevant | 0 | 0 | no_text gate: only 181 chars of text extracted (&lt; 400) |
| popPK | Yang_2003 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of albaconol's mechanism of action on guinea pig trachea, not a pharmacokinetic study of field_mushroom. |
| popPK | Yeh_2011 | irrelevant | 0 | 0 | The paper investigates the antioxidant properties of mushroom extracts in vitro and contains no pharmacokinetic data. |
| popPK | Zakir_2016 | irrelevant | 0 | 0 | The study is an in vitro mechanistic assay for neurotoxin detection and does not report pharmacokinetic parameters for field_mushroom. |
| popPK | Zavastin_2015 | irrelevant | 0 | 0 | The paper reports in vitro antioxidant and antihyperglycemic assays for Armillaria mellea extracts, containing no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Zhai_2025 | irrelevant | 0 | 0 | The paper is a neuroscience study on Parkinson's disease in mice and does not report pharmacokinetic parameters for field_mushroom. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The study investigates the association between mushroom consumption and cognitive performance (digit span), not the pharmacokinetics of a specific drug. |
| PGx | Zhao_2021 | not_relevant | 0 | 0 | The paper is a review of the antitumoral mechanisms of Inonotus obliquus and does not report pharmacogenomic effects on PK or PD parameters. |
| popPK | Zhu_2018 | irrelevant | 0 | 0 | no_text gate: only 109 chars of text extracted (&lt; 400) |
| popPK | Zhu_2023 | irrelevant | 0 | 0 | The paper analyzes the nutritional value, elemental composition, and antioxidant activity of a mushroom species, not the pharmacokinetics of a drug. |
| popPK | de_2020 | irrelevant | 0 | 0 | The study evaluates the nematocidal activity of a mushroom extract, not the pharmacokinetics of a drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfield_mushroom%5D&amp;body=Drug%3A%20field_mushroom%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_field_mushroom%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
