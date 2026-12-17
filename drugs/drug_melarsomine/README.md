<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Melarsomine&quot;}]"></div>

# Melarsomine

- **generic name:** Melarsomine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11528](https://go.drugbank.com/drugs/DB11528) · **PubChem:** none
- **molar mass:** 428.41 g/mol (C13H21AsN8S2) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Melarsomine">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM popPK screen).">in vitro</span> | [Suganuma_2017_IC50](drugs/drug_melarsomine/pd_Suganuma_2017_IC50.md) | trypanocidal activity (parasite viability) ← melarsomine · inhibition effect | — | Suganuma K et al., The establishment of in vitro culture a…, International journal for p… (2017) | [10.1016/j.ijpddr.2017.04.002](https://doi.org/10.1016/j.ijpddr.2017.04.002) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-17 03:43 | 6:33 | 0/0/0 | 1/0/0 | 0/0/0 | 235,944/12,858 | einfracz / qwen4.0-35b | 6 | 1/5 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 16 matched, 84 returned
- **screened:** 5  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Anadón_1990 | irrelevant | 0 | 0 | This paper studies the pharmacokinetics of pipemidic acid in chickens, not melarsomine; melarsomine is not mentioned at all. |
| popPK | Aso_2001 | irrelevant | 0 | 0 | This paper is about disopyramide, not melarsomine; melarsomine is not mentioned anywhere in the evidence. |
| popPK | Bisbee_2022 | irrelevant | 0 | 0 | This paper studies crenolanib pharmacokinetics in pediatric brain tumor patients; melarsomine is not the subject drug and is not mentioned. |
| popPK | Bowman_2017 | irrelevant | 1 | 0 | This is a narrative review about treatment efficacy and the "susceptibility gap" in heartworm treatment; no quantitative pharmacokinetic disposition parameters (CL, V, Q, ka, half-life, compartmental model) for melarsomine are reported. |
| popPK | Brazeau_2021 | irrelevant | 0 | 0 | This paper studies mycophenolic acid pharmacokinetics, not melarsomine; melarsomine is not mentioned at all. |
| popPK | Bressolle_1999 | irrelevant | 0 | 0 | This paper studies 5-fluorouracil (5-FU) pharmacokinetics, not melarsomine; melarsomine is not mentioned anywhere in the evidence. |
| popPK | Cacek_2017 | irrelevant | 0 | 0 | The paper studies oxymetazoline and tetracaine/PBBA pharmacokinetics; melarsomine is not mentioned or studied at all. |
| popPK | Campagne_2018 | irrelevant | 0 | 0 | This paper studies tacrolimus population pharmacokinetics in renal transplant recipients; melarsomine is not mentioned or studied at all. |
| popPK | Carlier_2013 | irrelevant | 0 | 0 | This paper studies amoxicillin/clavulanic acid pharmacokinetics, not melarsomine; melarsomine is not mentioned at all. |
| popPK | Chabot_1998 | irrelevant | 0 | 0 | This paper is about irinotecan pharmacokinetics, not melarsomine; melarsomine is not mentioned at all. |
| popPK | Colburn_1978 | irrelevant | 0 | 0 | no_text gate: only 130 chars of text extracted (&lt; 400) |
| popPK | Crawford_1948 | irrelevant | 0 | 0 | This paper studies renal clearance of creatinine, inulin, thiosulfate, diodrast, and PAH in humans; melarsomine is not mentioned or studied at all. |
| popPK | Cruz_2021 | irrelevant | 0 | 0 | This paper studies (-)-hydroxycitric acid from Garcinia cambogia extract, not melarsomine; melarsomine is not mentioned anywhere in the evidence. |
| popPK | DEUTSCH_1952 | irrelevant | 0 | 0 | no_text gate: only 62 chars of text extracted (&lt; 400) |
| popPK | Dodin_2021 | irrelevant | 0 | 0 | The paper is about lamotrigine population pharmacokinetics, not melarsomine; melarsomine is not mentioned at all. |
| popPK | Emoto-Yamamoto_2015 | irrelevant | 0 | 0 | This paper is about erlotinib pharmacokinetics in NSCLC patients, not melarsomine; melarsomine is not mentioned at all. |
| popPK | Fernandez-Teruel_2024 | irrelevant | 0 | 0 | This paper is about capivasertib, not melarsomine; melarsomine is not mentioned anywhere in the evidence. |
| popPK | Forrest_1982 | irrelevant | 0 | 0 | This paper is about paracetamol pharmacokinetics, not melarsomine; melarsomine is not mentioned at all. |
| popPK | Fredj_1986 | irrelevant | 0 | 0 | no_text gate: only 93 chars of text extracted (&lt; 400) |
| popPK | Gilliot_2020 | irrelevant | 0 | 0 | The study concerns tranexamic acid pharmacokinetics, not melarsomine; melarsomine is not mentioned at all. |
| popPK | Golden_1994 | irrelevant | 0 | 0 | This paper studies adinazolam and probenecid pharmacokinetics in humans; melarsomine is not mentioned or studied at all. |
| popPK | Grassin-Delyle_2013 | irrelevant | 0 | 0 | This paper studies tranexamic acid pharmacokinetics, not melarsomine; melarsomine is not mentioned at all. |
| popPK | Grassin-Delyle_2019 | irrelevant | 0 | 0 | This paper is about tranexamic acid (TXA) pharmacokinetics, not melarsomine; melarsomine is not studied here at all. |
| popPK | Hong_2008 | irrelevant | 0 | 0 | This paper studies metformin pharmacokinetics, not melarsomine; melarsomine is not mentioned anywhere in the evidence. |
| popPK | Hébert_2018 | irrelevant | 0 | 0 | This is an efficacy study of melarsomine against Trypanosoma equiperdum in horses; no pharmacokinetic or disposition parameters are reported. |
| popPK | Jawień_2017 | irrelevant | 0 | 0 | The paper studies valproic acid (VPA) pharmacokinetics, not melarsomine; melarsomine is not mentioned at all. |
| popPK | Jia_2011 | irrelevant | 0 | 0 | This paper studies azurin-p28 (NSC745104), a p53 ubiquitination inhibitor peptide, not melarsomine; melarsomine is not mentioned anywhere in the evidence. |
| popPK | Lee_2009 | irrelevant | 0 | 0 | The paper studies 2'-benzoyloxycinnamaldehyde (BCA) and its metabolites in rats; melarsomine is not mentioned or studied anywhere in this work. |
| popPK | Lodi_1973 | irrelevant | 0 | 0 | no_text gate: only 45 chars of text extracted (&lt; 400) |
| popPK | Loew_1992 | irrelevant | 0 | 0 | no_text gate: only 60 chars of text extracted (&lt; 400) |
| popPK | Maksimowich_1997 | irrelevant | 0 | 0 | This is an in vitro vascular reactivity study on isolated pulmonary artery rings, not a pharmacokinetic study; no disposition parameters are reported. |
| popPK | Marsot_2017 | irrelevant | 0 | 0 | This paper is about rifampicin population pharmacokinetics, not melarsomine; melarsomine is not mentioned at all. |
| popPK | Mathurkar_2018 | irrelevant | 0 | 0 | This paper studies salicylic acid pharmacokinetics in sheep; melarsomine is not mentioned or studied at all. |
| popPK | McMahon_2002 | irrelevant | 0 | 0 | The study concerns a peptide nucleic acid targeting the rat neurotensin receptor, not melarsomine; melarsomine is not studied here at all. |
| popPK | Meaney_2019 | irrelevant | 0 | 0 | This paper studies mycophenolic acid pharmacokinetics, not melarsomine; melarsomine is not mentioned at all. |
| popPK | Min_2025 | irrelevant | 0 | 0 | This paper is about GLP-1 receptor agonists and tirzepatide; melarsomine is not mentioned or studied at all. |
| popPK | Minami_2009 | irrelevant | 0 | 0 | This paper studies docetaxel pharmacokinetics, not melarsomine; melarsomine is not mentioned at all. |
| popPK | Mohammadpour_2011 | irrelevant | 0 | 0 | This paper studies valproic acid pharmacokinetics, not melarsomine; melarsomine is not mentioned at all. |
| popPK | Moorhead_2023 | irrelevant | 0 | 0 | This study examines doxycycline dosing and pathology in heartworm-infected dogs; melarsomine is only mentioned as a future/recommended treatment, with no PK data or quantitative disposition parameters reported. |
| popPK | Mugabo_2019 | irrelevant | 0 | 0 | The study is about pyrazinamide and pyrazinoic acid pharmacokinetics in MDR-TB patients; melarsomine is not mentioned or studied at all. |
| popPK | Mulford_2026 | irrelevant | 0 | 0 | The paper studies vonoprazan pharmacokinetics in pediatric GERD patients; melarsomine is not mentioned or studied anywhere in this paper. |
| popPK | Nanga_2022 | irrelevant | 0 | 0 | This paper studies mycophenolate mofetil/mycophenolic acid pharmacokinetics in autoimmune hepatitis patients; melarsomine is not mentioned or studied anywhere in the evidence. |
| popPK | Nitsche_1982 | irrelevant | 0 | 0 | This paper studies valproic acid pharmacokinetics, not melarsomine; melarsomine is not mentioned at all. |
| popPK | Oelschläger_1988 | irrelevant | 0 | 0 | no_text gate: only 164 chars of text extracted (&lt; 400) |
| popPK | Olivarez_2020 | irrelevant | 0 | 0 | This study is about pantoprazole pharmacokinetics in neonatal calves; melarsomine is not mentioned or studied anywhere in the paper. |
| popPK | Palnaes_1996 | irrelevant | 0 | 0 | This paper studies glycine-extended gastrin-17 pharmacokinetics in humans, not melarsomine at all. |
| popPK | Payen_2005 | irrelevant | 0 | 0 | This paper studies mycophenolic acid (MPA) pharmacokinetics in pediatric kidney transplant patients; melarsomine is not mentioned or studied at all. |
| popPK | ROHOLT_1951 | irrelevant | 0 | 0 | no_text gate: only 46 chars of text extracted (&lt; 400) |
| popPK | Rais_2014 | irrelevant | 0 | 0 | The paper is about 2-PMPA (a GCP-II inhibitor), not melarsomine; melarsomine is not mentioned anywhere in the evidence. |
| popPK | Ramanathan_1986 | irrelevant | 0 | 0 | This paper studies lidocaine pharmacokinetics in preeclamptic vs normotensive parturients; melarsomine is not mentioned or studied at all. |
| popPK | Rey_1992 | irrelevant | 0 | 0 | The paper is about vigabatrin pharmacokinetics, not melarsomine; melarsomine is not mentioned at all. |
| popPK | Rong_2019 | irrelevant | 0 | 0 | This paper studies mycophenolic acid pharmacokinetics, not melarsomine; melarsomine is not mentioned anywhere in the evidence. |
| popPK | Sam_2009 | irrelevant | 0 | 0 | This paper studies mycophenolic acid (MPA) pharmacokinetics in kidney transplant recipients; melarsomine is not mentioned or studied anywhere in the evidence. |
| popPK | Scott_1994 | irrelevant | 0 | 0 | The paper is about sumatriptan pharmacokinetics, not melarsomine; melarsomine is not mentioned at all. |
| popPK | Seng_2015 | irrelevant | 0 | 0 | This paper studies isoniazid pharmacokinetics, not melarsomine; melarsomine is not mentioned at all. |
| popPK | Shanmugalingam_2019 | irrelevant | 0 | 0 | This paper studies the pharmacokinetics of aspirin/salicylic acid in pregnancy, not melarsomine; melarsomine is not mentioned at all. |
| popPK | Shen_1980 | irrelevant | 0 | 0 | This paper studies hydralazine pharmacokinetics, not melarsomine; melarsomine is not mentioned at all. |
| popPK | Smith_2017 | irrelevant | 0 | 0 | This paper studies clindamycin pharmacokinetics in children, not melarsomine; melarsomine is not mentioned at all. |
| popPK | Staatz_2005 | irrelevant | 0 | 0 | This paper studies mycophenolic acid (MPA) pharmacokinetics in kidney transplant patients; melarsomine is not mentioned or studied at all. |
| popPK | Tekeli_2020 | irrelevant | 0 | 0 | The study is about tolfenamic acid in goats, not melarsomine; melarsomine is not mentioned at all. |
| PGx | Touratier_1992 | not_relevant | 0 | 0 | This is a conference report on Trypanosoma evansi; melarsomine is mentioned only as a new trypanocide with a recommended dosage, with no pharmacogenomic analysis of any gene variant effect on PK or PD parameters. |
| popPK | Turk_2021 | irrelevant | 0 | 0 | The paper studies tolfenamic acid pharmacokinetics in geese; melarsomine is not mentioned or studied at all. |
| popPK | Turk_2021_2 | irrelevant | 0 | 0 | The study is about tolfenamic acid in goats, not melarsomine; melarsomine is not studied at all. |
| popPK | Ulldemolins_2011 | irrelevant | 0 | 0 | This is a review on hypoalbuminaemia and protein-bound antibacterials; melarsomine is not discussed at all and no PK parameters for it are reported. |
| popPK | Vinayek_1991 | irrelevant | 0 | 0 | This paper studies omeprazole pharmacokinetics in Zollinger-Ellison syndrome patients; melarsomine is not mentioned or studied at all. |
| popPK | Wang_2004 | irrelevant | 0 | 0 | The paper concerns nipecotic acid, not melarsomine; melarsomine is not mentioned anywhere in the evidence. |
| popPK | Wang_2015 | irrelevant | 0 | 0 | This paper studies mycophenolic acid (MPA) pharmacokinetics in lung transplant patients; melarsomine is not mentioned or studied anywhere in the evidence. |
| popPK | Wei_2022 | irrelevant | 0 | 0 | This paper studies mycophenolate mofetil/mycophenolic acid pharmacokinetics, not melarsomine; melarsomine is not mentioned anywhere in the evidence. |
| popPK | Wheeler_2023 | irrelevant | 0 | 0 | Melarsomine is mentioned only once as background context for existing macrofilaricides; no pharmacokinetic parameters or disposition data are reported for it. |
| popPK | Yang_2019 | irrelevant | 0 | 0 | This paper studies amoxicillin and clavulanic acid pharmacokinetics in cats; melarsomine is not mentioned or studied at all. |
| popPK | Yu_2017 | irrelevant | 0 | 0 | This paper studies mycophenolic acid (from mycophenolate mofetil), not melarsomine; melarsomine is not mentioned at all. |
| popPK | Zamek-Gliszczynski_2021 | irrelevant | 0 | 0 | The paper is about linerixibat, not melarsomine; melarsomine is not mentioned anywhere in the evidence. |
| popPK | Zhao_2018 | irrelevant | 0 | 0 | The study is about pristimerin pharmacokinetics in rats; melarsomine is not mentioned or studied in any capacity. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmelarsomine%5D&amp;body=Drug%3A%20melarsomine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_melarsomine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
