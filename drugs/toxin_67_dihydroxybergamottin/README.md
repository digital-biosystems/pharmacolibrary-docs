<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;6,7-Dihydroxybergamottin&quot;}]"></div>

# 6,7-Dihydroxybergamottin

- **generic name:** 6,7-Dihydroxybergamottin
- **T3DB:** [T3D0842](http://www.t3db.ca/toxins/T3D0842) · **PubChem:** none

## About

6,7-Dihydroxybergamottin is a furocoumarin. Furocoumarins, are phototoxic and photocarcinogenic. They intercalate DNA and photochemically induce mutations. …

- **Category:** Plant Toxin, Food Toxin, Natural Toxin
- **Mechanism of toxicity:** The mechanism of action many furocoumarins is based on their ability to form photoadducts with DNA and other cellular components such as RNA, proteins, and several proteins found in the membrane such as phospholipases A2 and C, Ca-dependent and cAMPdependent protein-kinase and epidermal growth factor. Furocoumarins intercalate between base pairs of DNA and after ultraviolet-A irradiation, giving cycloadducts. 6,7-Dihydroxybergamottin also acts as a CYP3A4 inhibitor.
- **Health effects:** The furocoumarin 8-methoxypsoralen is carcinogenic to humans, and possibly 5-methoxypsoralen as well. There is some evidence from mouse studies that other furocoumarins are carcinogenic when combined with exposure to UVA radiation. …
- **Carcinogenicity:** Not listed by IARC. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D0842">T3DB T3D0842</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 145414-76-2</small></p>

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
| 2026-12-06 10:01 | 14:24 | 0/0/0 | 0/0/0 | 0/0/0 | 143,536/30,728 | openai / gpt-6-luna | 13 | 8/5 | 13/0 | 0 |

## Coverage

- **PubMed hits:** 96 matched, 85 returned
- **screened:** 5  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_9 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Yuan_2026.pdf` | Yuan Q et al., Mechanistic Analyses and Physiologicall…, Clinical pharmacology and t… (2026) | popPK | 8 | [10.1002/cpt.70583](https://doi.org/10.1002/cpt.70583) | [43126813](https://pubmed.ncbi.nlm.nih.gov/43126813) | Dihydroxybergamottin is included in a PBPK model, but no numeric values are present in the evidence. |
| `Bailey_2000.pdf` | Bailey DG et al., Grapefruit-felodipine interaction: effe…, Clinical pharmacology and t… (2000) | pgx | 7 | [10.1067/mcp.2000.110774](https://doi.org/10.1067/mcp.2000.110774) | [11103749](https://www.ncbi.nlm.nih.gov/pubmed/11103749) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Cook_2002.pdf` | Cook CS et al., Involvement of CYP3A in the metabolism…, Drug metabolism and disposi… (2002) | pgx | 7 | [10.1124/dmd.30.12.1344](https://doi.org/10.1124/dmd.30.12.1344) | [12433801](https://www.ncbi.nlm.nih.gov/pubmed/12433801) | metadata signals extractable PGX data (CYP3A, PK/PD-context) |
| `Evans_2000.pdf` | Evans AM, Influence of dietary components on the…, Therapeutic drug monitoring (2000) | pgx | 7 | [10.1097/00007691-200002000-00028](https://doi.org/10.1097/00007691-200002000-00028) | [10688276](https://www.ncbi.nlm.nih.gov/pubmed/10688276) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Fuhr_2023.pdf` | Fuhr LM et al., Physiologically Based Pharmacokinetic M…, Clinical pharmacology and t… (2023) | pgx | 7 | [10.1002/cpt.2968](https://doi.org/10.1002/cpt.2968) | [37307228](https://www.ncbi.nlm.nih.gov/pubmed/37307228) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Kakar_2004.pdf` | Kakar SM et al., 6'7'-Dihydroxybergamottin contributes t…, Clinical pharmacology and t… (2004) | pgx | 7 | [10.1016/j.clpt.2004.02.007](https://doi.org/10.1016/j.clpt.2004.02.007) | [15179411](https://www.ncbi.nlm.nih.gov/pubmed/15179411) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Malhotra_2001.pdf` | Malhotra S et al., Seville orange juice-felodipine interac…, Clinical pharmacology and t… (2001) | pgx | 7 | [10.1067/mcp.2001.113185](https://doi.org/10.1067/mcp.2001.113185) | [11180034](https://www.ncbi.nlm.nih.gov/pubmed/11180034) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Paine_2005.pdf` | Paine MF et al., Two major grapefruit juice components d…, The Journal of pharmacology… (2005) | pgx | 7 | [10.1124/jpet.104.076836](https://doi.org/10.1124/jpet.104.076836) | [15485894](https://www.ncbi.nlm.nih.gov/pubmed/15485894) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Strauch_2009.pdf` | Strauch K et al., Dose-response relationship for the phar…, Food and chemical toxicolog… (2009) | pgx | 7 | [10.1016/j.fct.2009.05.004](https://doi.org/10.1016/j.fct.2009.05.004) | [19445995](https://www.ncbi.nlm.nih.gov/pubmed/19445995) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |

<sub>queue written 2026-12-06 10:00 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Ainslie_2014 | not_relevant | 0 | 0 | The paper studies DHB-mediated CYP3A4 inhibition and loperamide exposure, not genetic variation affecting a PK/PD parameter of DHB. |
| PGx | Araki_2012 | not_relevant | 0 | 0 | The study examines DHB-mediated CYP3A4 inhibition in cells, not effects of a gene variant, genotype, or phenotype on a PK/PD parameter. |
| PGx | Arayne_2005 | not_relevant | 0 | 0 | The text discusses grapefruit juice effects and individual CYP3A4 expression, but reports no gene variant, genotype, or phenotype effect on a PK/PD parameter of 6',7'-dihydroxybergamottin. |
| PGx | Bailey_1998 | not_relevant | 0 | 0 | The text discusses grapefruit juice effects and individual CYP3A4 expression, but reports no genotype-related PK/PD effect for 6′,7′-dihydroxybergamottin. |
| popPK | Bailey_1998_2 | irrelevant | 0 | 0 | 6',7'-dihydroxybergamottin is a grapefruit-juice component, while the reported pharmacokinetic values are for felodipine. |
| popPK | Bailey_2000 | irrelevant | 1 | 0 | 6′,7′-Dihydroxybergamottin was tested for CYP3A4 inhibition, but no disposition parameter or numeric value is provided. |
| PGx | Bailey_2000 | not_relevant | 0 | 0 | The paper reports grapefruit constituents inhibiting CYP3A4 and affecting felodipine pharmacokinetics, but no pharmacogenomic effect on a parameter of 6',7'-dihydroxybergamottin. |
| popPK | Buchanan_2018 | irrelevant | 0 | 0 | The kinetic data concern berberine, dihydroberberine, and their metabolite, not 67_dihydroxybergamottin. |
| popPK | Cook_2002 | irrelevant | 0 | 0 | 67-dihydroxybergamottin is only an inhibitor; the kinetic values are for eplerenone. |
| PGx | Cook_2002 | not_relevant | 0 | 0 | 6′,7′-Dihydroxybergamottin is used as a CYP3A inhibitor; the paper reports no pharmacogenomic effect on its PK or PD parameters. |
| PGx | Diaconu_2011 | not_relevant | 0 | 0 | The text discusses grapefruit-juice interactions but reports no gene variant, genotype, or phenotype effect on a PK/PD parameter of 6′,7′-dihydroxybergamottin. |
| popPK | Dresser_2002 | irrelevant | 0 | 0 | The numeric IC50 values describe in-vitro transporter inhibition, not 67_dihydroxybergamottin toxicokinetics. |
| PGx | Dresser_2003 | not_relevant | 0 | 0 | The text describes fruit-juice interactions and furanocoumarin constituents, but reports no gene variant, genotype, or phenotype effect on a PK or PD parameter of 6',7'-dihydroxybergamottin. |
| popPK | Eagling_1999 | irrelevant | 0 | 0 | The numeric IC50 measures inhibition of saquinavir metabolism, not 67-dihydroxybergamottin disposition. |
| PGx | Eagling_1999 | not_relevant | 0 | 0 | The study tests inhibition by grapefruit components in vitro and reports no gene variant, genotype, or phenotype effects. |
| PGx | Edwards_1999 | not_relevant | 0 | 0 | The paper reports no gene variant, genotype, or phenotype effect on a PK/PD parameter of 6',7'-dihydroxybergamottin. |
| popPK | Evans_2000 | irrelevant | 0 | 0 | This review provides no quantitative toxicokinetic parameters for 67_dihydroxybergamottin. |
| PGx | Evans_2000 | not_relevant | 0 | 0 | The text discusses dietary effects of 6',7'-dihydroxybergamottin but reports no gene variant, genotype, or phenotype effect on its PK/PD parameters. |
| popPK | Fenneteau_2010 | irrelevant | 0 | 0 | DHB is modeled only as a CYP3A inhibitor, with no quantitative kinetic parameters for DHB itself reported. |
| popPK | Fuhr_2023 | irrelevant | 0 | 0 | no_text gate: only 147 chars of text extracted (&lt; 400) |
| PGx | Fuhr_2023 | not_relevant | 0 | 0 | The paper models CYP3A4-mediated grapefruit–drug interactions but does not report genotype- or phenotype-dependent effects on a PK/PD parameter of 6,7-dihydroxybergamottin. |
| PGx | Fujita_2008 | not_relevant | 0 | 0 | The study examines citrus-extract inhibition of CYP enzymes, not how a gene variant, genotype, or phenotype changes a PK/PD parameter of 6′,7′-dihydroxybergamottin. |
| PGx | Gurley_2004 | not_relevant | 0 | 0 | The paper reports no pharmacogenomic effect; 6',7'-dihydroxybergamottin is only mentioned as absent from the supplement. |
| PGx | Guttman_2020 | not_relevant | 0 | 0 | The paper studies grapefruit compounds’ inhibition of CYP3A4, not a gene variant or genotype effect on a PK/PD parameter of 67-dihydroxybergamottin. |
| PGx | Kakar_2004 | not_relevant | 0 | 0 | The paper examines a grapefruit-juice interaction, not a gene variant or genotype effect on a pharmacokinetic or pharmacodynamic parameter. |
| popPK | Koinuma_2025 | irrelevant | 0 | 0 | The kinetic values are for jabara flavonoids, not 67-dihydroxybergamottin. |
| PGx | Koinuma_2025 | not_relevant | 0 | 0 | The study examines enzyme inhibition by jabara juice compounds and reports no pharmacogenomic effect on a PK or PD parameter of 6',7'-dihydroxybergamottin. |
| popPK | Kuntz_2015 | irrelevant | 0 | 0 | The paper reports kinetics for anthocyanins and 3,4-dihydroxybenzoic acid, not 67_dihydroxybergamottin. |
| popPK | Li_2021 | irrelevant | 0 | 0 | The study measures pomelo-oil composition and antioxidant activity, not toxicokinetics; the numeric 6′,7′-DHB concentration is not shown in the referenced table. |
| PGx | Lin_2012 | not_relevant | 0 | 0 | The study tests an engineered CYP3A4 mutation’s effect on enzyme inactivation by DHBG, not a pharmacogenomic effect on a DHBG PK or PD parameter. |
| popPK | Locatelli_2019 | irrelevant | 0 | 0 | The paper validates an analytical method for different UV filters and reports no kinetic parameters for 67_dihydroxybergamottin. |
| popPK | Malhotra_2001 | irrelevant | 1 | 0 | The reported values are juice concentrations and in vitro CYP3A4 inhibition, not toxicokinetic parameters for 6',7'-dihydroxybergamottin. |
| PGx | Malhotra_2001 | not_relevant | 0 | 0 | No gene variant, genotype, or phenotype effect is reported; the paper examines furocoumarin effects on felodipine and CYP3A4 activity. |
| PGx | Manthey_2005 | not_relevant | 0 | 0 | The paper measures furanocoumarin concentrations in grapefruit juice fractions and reports no gene variant or genotype effect on a PK or PD parameter of 6′,7′-dihydroxybergamottin. |
| popPK | Mohri_2001 | irrelevant | 0 | 0 | DHB is only a co-exposure; the reported pharmacokinetic results are for nifedipine, not DHB. |
| PGx | Myung_2012 | not_relevant | 0 | 0 | Reports fungal biotransformation and CYP3A4 inhibition, but no gene variant, genotype, or phenotype effect. |
| PGx | Paine_2004 | not_relevant | 0 | 0 | The paper reports CYP3A4 inhibition kinetics of DHB, not effects of genetic variants, genotypes, or phenotypes on a PK or PD parameter. |
| PGx | Paine_2005 | not_relevant | 0 | 0 | The study examines time- and substrate-dependent inhibition of CYP3A4 by DHB and bergamottin, not effects of a gene variant, genotype, or phenotype. |
| popPK | Rajaram_2013 | irrelevant | 0 | 0 | The kinetic values are for the fluorescent glucose analog 2-NBDG, not 67_dihydroxybergamottin. |
| PGx | Row_2006 | not_relevant | 0 | 0 | The paper reports in vitro CYP3A4 inhibition by 6′,7′-dihydroxybergamottin but no gene variant, genotype, or phenotype effect. |
| popPK | Sakamoto_2026 | irrelevant | 1 | 0 | The reported numeric constants describe DHB-mediated CYP3A5 inhibition, not DHB disposition or toxicokinetics. |
| PGx | Sakamoto_2026 | not_relevant | 0 | 0 | The study measures DHB inhibition kinetics of CYP3A5 in vitro but does not assess how a CYP3A5 variant, genotype, or phenotype changes a PK/PD parameter of DHB. |
| popPK | Secker_2023 | irrelevant | 0 | 0 | The paper studies EGCG and Aβ aggregates, not 67_dihydroxybergamottin, and reports no kinetic parameters for it. |
| PGx | Seki_2019 | not_relevant | 0 | 0 | The study examines DHB-mediated inhibition of CYP2C19, not how a genetic variant, genotype, or phenotype affects a PK/PD parameter of DHB. |
| PGx | Sevrioukova_2019 | not_relevant | 0 | 0 | The study examines CYP3A4 binding and structure, but reports no gene variant, genotype, or phenotype effect on a PK/PD parameter of 6′,7′-dihydroxybergamottin. |
| PGx | Shalaby_2023 | not_relevant | 0 | 0 | The paper reports citrus-compound docking and hepatoprotective effects, but no gene variant/genotype/phenotype effect on a PK or PD parameter of 6′,7′-dihydroxybergamottin. |
| popPK | Sharpe_1990 | irrelevant | 0 | 0 | The paper studies 2,3-dihydroxybenzoic acid, not 67-dihydroxybergamottin, and reports no kinetic parameters for the target. |
| PGx | Stohs_2014 | not_relevant | 0 | 0 | The study measures furanocoumarin content in bitter orange extracts and reports no gene-variant effect on a PK or PD parameter of 6',7'-dihydroxybergamottin. |
| popPK | Strauch_2009 | irrelevant | 0 | 0 | 6′,7′-dihydroxybergamottin is measured as a grapefruit-juice component, but no kinetic parameters for it are reported. |
| PGx | Strauch_2009 | not_relevant | 0 | 0 | No gene variant, genotype, or phenotype is evaluated; the paper reports grapefruit juice dose effects, not a pharmacogenomic effect on 6′,7′-dihydroxybergamottin PK or PD. |
| PGx | Tassaneeyakul_2000 | not_relevant | 0 | 0 | The paper reports in vitro CYP inhibition by DHB, but no gene variant, genotype, or phenotype effect on a PK or PD parameter. |
| PGx | Ueno_2021 | not_relevant | 0 | 0 | The paper evaluates DHBG CYP3A4 inhibition in cell lines but reports no gene variant, genotype, or phenotype effect on a PK or PD parameter. |
| popPK | Uesawa_2005 | irrelevant | 0 | 0 | 67-dihydroxybergamottin is only quantified in juice; the kinetic parameters are for nifedipine in rats. |
| popPK | Uesawa_2006 | irrelevant | 1 | 0 | DHB values describe photodegradation in grapefruit juice, while the rat pharmacokinetic parameters are for nifedipine. |
| popPK | Uesawa_2011 | irrelevant | 1 | 8 | Numeric DHB concentrations and inhibition-model coefficients are shown, but no toxicokinetic parameter is reported. |
| PGx | Wang_2013 | not_relevant | 0 | 0 | 6′,7′-Dihydroxybergamottin is used as a CYP3A4 inhibitor, but the paper reports no pharmacogenomic effect on its PK or PD parameters. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | This review concerns dihydroberberine, not 67_dihydroxybergamottin, and provides no numeric kinetic values for the target. |
| PGx | Wangensteen_2003 | not_relevant | 0 | 0 | The study tests epoxybergamottin inhibition of CYP3A4 in vitro and reports no gene variant, genotype, or phenotype effect on a PK/PD parameter of 6',7'-dihydroxybergamottin. |
| PGx | Yan_2025 | not_relevant | 0 | 0 | The study models CYP3A4-catalyzed oxidation of DHB but reports no gene variant or genotype effect on a pharmacokinetic or pharmacodynamic parameter. |
| popPK | Yuan_2026 | relevant | 8 | 0 | Dihydroxybergamottin is included in a PBPK model, but no numeric values are present in the evidence. |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | Quantitative pharmacokinetics are reported for omeprazole, while 67-dihydroxybergamottin is only identified as a component. |
| popPK | Zheng_2012 | irrelevant | 0 | 0 | 6′,7′-Dihydroxybergamottin is an inhibitor; the reported clearance values are for vitamin D, not the inhibitor. |
| PGx | Zheng_2012 | not_relevant | 0 | 0 | No gene variant/genotype/phenotype effect on a PK/PD parameter of 6′,7′-dihydroxybergamottin is reported; it is used as a CYP3A4 inhibitor. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B67_dihydroxybergamottin%5D&amp;body=Drug%3A%2067_dihydroxybergamottin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_67_dihydroxybergamottin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
