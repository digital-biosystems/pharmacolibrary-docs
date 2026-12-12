<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Arformoterol&quot;}]"></div>

# Arformoterol

- **generic name:** Arformoterol
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB01274](https://go.drugbank.com/drugs/DB01274) · **PubChem:** [CID 3083544](https://pubchem.ncbi.nlm.nih.gov/compound/3083544)
- **molar mass:** 344.4049 g/mol (C19H24N2O4) — DrugBank
- **groups:** approved

## About

**Description.** Arformoterol is a bronchodilator. It works by relaxing muscles in the airways to improve breathing. Arformoterol inhalation is used to prevent bronchoconstriction in people with chronic obstructive pulmonary disease, including chronic bronchitis and emphysema. The use of arformoterol is pending revision due to safety concerns in regards to an increased risk of severe exacerbation of asthma symptoms, leading to hospitalization as well as death in some patients using long-acting beta agonists for the treatment of asthma.

**Indication.** Arformoterol is indicated in the maintenance treatment of bronchoconstriction in patients with chronic obstructive pulmonary disease (COPD), including chronic bronchitis and emphysema.[L43732]

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB01274">DrugBank DB01274</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| arformoterol | parent | 344.405 | C19H24N2O4 | DrugBank | [3083544](https://pubchem.ncbi.nlm.nih.gov/compound/3083544) | Back_2020 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Back_2020_value_rse](drugs/drug_arformoterol/Arformoterol_Back2020_value_rse.md) | — | 1-compartment (no model) | 3 | Back HM et al., Exposure-Response and Clinical Outcome…, Pharmaceutics (2020) | [10.3390/pharmaceutics12040336](https://doi.org/10.3390/pharmaceutics12040336) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [↳ formoterol_value_rse](drugs/drug_arformoterol/Arformoterol_Back2020_formoterol_value_rse.md) | — | 1-compartment (no model) | 1 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Karadas_2007_Relaxant_effect](drugs/drug_arformoterol/pd_Karadas_2007_Relaxant_effect.md) | Relaxant effect ← formoterol · direct Emax (saturable) effect | — | Karadas B et al., Effects of formoterol and BRL 37344 on…, Vascular pharmacology (2007) | [10.1016/j.vph.2006.12.002](https://doi.org/10.1016/j.vph.2006.12.002) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Back_2020_FEV1](drugs/drug_arformoterol/pd_Back_2020_FEV1.md) | FEV1 ← formoterol · indirect response — drug stimulates the production of FEV1 | — | Back HM et al., Exposure-Response and Clinical Outcome…, Pharmaceutics (2020) | [10.3390/pharmaceutics12040336](https://doi.org/10.3390/pharmaceutics12040336) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Panunzi_2022_FEV1](drugs/drug_arformoterol/pd_Panunzi_2022_FEV1.md) | FEV1 ← E · delayed effect through an effect compartment | — | Panunzi S et al., Validation of a simplified-geometry mod…, Frontiers in physiology (2022) | [10.3389/fphys.2022.1018050](https://doi.org/10.3389/fphys.2022.1018050) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=arformoterol).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | brain | `CYP2D6` substrate | DrugBank actor |
| metabolism | liver | `CYP2A6` substrate, `CYP2C19` substrate, `CYP2C9` substrate, `CYP2D6` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: ADCY1 (activator), ADRB2 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 17:25 | 24:07 | 1/1/0 | 2/1/0 | 0/0/0 | 727,170/45,985 | einfracz / qwen3.8-27b | 14 | 0/14 | 14/0 | 0 |

## Coverage

- **PubMed hits:** 375 matched, 206 returned
- **screened:** 9  ·  **relevant:** 0
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_22 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bellantuono_2008.pdf` | Bellantuono V et al., The adrenergic receptor subtypes presen…, Comparative biochemistry an… (2008) | pd | 5 | [10.1016/j.cbpc.2008.05.001](https://doi.org/10.1016/j.cbpc.2008.05.001) | [18544474](https://www.ncbi.nlm.nih.gov/pubmed/18544474) | metadata signals extractable PD data (EC50) |
| `Bjermer_2013.pdf` | Bjermer L et al., Comparison of the bronchodilator and sy…, Therapeutic advances in res… (2013) | pd | 5 | [10.1177/1753465813497527](https://doi.org/10.1177/1753465813497527) | [23907810](https://www.ncbi.nlm.nih.gov/pubmed/23907810) | metadata signals extractable PD data (Emax) |
| `Boulton_1996.pdf` | Boulton DW et al., Enantioselective disposition of albuter…, Clinical reviews in allergy… (1996) | pd | 5 | [10.1007/BF02772207](https://doi.org/10.1007/BF02772207) | [8866176](https://www.ncbi.nlm.nih.gov/pubmed/8866176) | metadata signals extractable PD data (concentration-effect) |
| `Derks_1997.pdf` | Derks MG et al., Biphasic effect-time courses in man aft…, The Journal of pharmacology… (1997) | pd | 5 |  | [9353404](https://www.ncbi.nlm.nih.gov/pubmed/9353404) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Wallman_2022.pdf` | Wallman M et al., An integrative pharmacokinetic-cardiova…, Journal of pharmacological… (2022) | pd | 5 | [10.1016/j.vascn.2022.107171](https://doi.org/10.1016/j.vascn.2022.107171) | [35398273](https://www.ncbi.nlm.nih.gov/pubmed/35398273) | metadata signals extractable PD data (EC50) |
| `van_1998.pdf` | van den Berg BT et al., Pharmacokinetics and effects of formote…, European journal of clinica… (1998) | pd | 5 | [10.1007/s002280050494](https://doi.org/10.1007/s002280050494) | [9776436](https://www.ncbi.nlm.nih.gov/pubmed/9776436) | metadata signals extractable PD data (PK/PD) |
| `van_1999.pdf` | van den Berg BT et al., Pharmacokinetic/pharmacodynamic modelli…, Pulmonary pharmacology & th… (1999) | pd | 5 | [10.1006/pupt.1999.0199](https://doi.org/10.1006/pupt.1999.0199) | [10419838](https://www.ncbi.nlm.nih.gov/pubmed/10419838) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Bao_1998.pdf` | Bao Y et al., [Inquiry into the mechanism of long-act…, Zhongguo yi xue ke xue yuan… (1998) | pd | 4 |  | [11367704](https://www.ncbi.nlm.nih.gov/pubmed/11367704) | metadata signals extractable PD data (EC50) |
| `Bardou_1999.pdf` | Bardou M et al., Pharmacological and biochemical study o…, Naunyn-Schmiedeberg's archi… (1999) | pd | 4 | [10.1007/s002109900092](https://doi.org/10.1007/s002109900092) | [10551283](https://www.ncbi.nlm.nih.gov/pubmed/10551283) | metadata signals extractable PD data (Emax) |
| `Cazzola_2014.pdf` | Cazzola M et al., Pharmacological characterization of the…, European journal of pharmac… (2014) | pd | 4 | [10.1016/j.ejphar.2014.10.025](https://doi.org/10.1016/j.ejphar.2014.10.025) | [25446566](https://www.ncbi.nlm.nih.gov/pubmed/25446566) | metadata signals extractable PD data (Emax) |
| `Cazzola_2015.pdf` | Cazzola M et al., Searching for the synergistic effect be…, Respiratory medicine (2015) | pd | 4 | [10.1016/j.rmed.2015.08.005](https://doi.org/10.1016/j.rmed.2015.08.005) | [26303336](https://www.ncbi.nlm.nih.gov/pubmed/26303336) | metadata signals extractable PD data (EC50) |
| `Lemoine_1992.pdf` | Lemoine H et al., Highly potent beta-2 sympathomimetics c…, The Journal of pharmacology… (1992) | pd | 4 |  | [1313869](https://www.ncbi.nlm.nih.gov/pubmed/1313869) | metadata signals extractable PD data (EC50) |
| `Lemoine_1993.pdf` | Lemoine H et al., [Pharmacologic characterization of form…, Pneumologie (Stuttgart, Ger… (1993) | pd | 4 |  | [8506253](https://www.ncbi.nlm.nih.gov/pubmed/8506253) | metadata signals extractable PD data (EC50) |
| `Linden_1992.pdf` | Linden M, The effects of beta 2-adrenoceptor agon…, British journal of pharmaco… (1992) | pd | 4 | [10.1111/j.1476-5381.1992.tb14479.x](https://doi.org/10.1111/j.1476-5381.1992.tb14479.x) | [1358381](https://www.ncbi.nlm.nih.gov/pubmed/1358381) | metadata signals extractable PD data (IC50) |
| `Lindén_1993.pdf` | Lindén A et al., Salmeterol, formoterol, and salbutamol…, Thorax (1993) | pd | 4 | [10.1136/thx.48.5.547](https://doi.org/10.1136/thx.48.5.547) | [8100652](https://www.ncbi.nlm.nih.gov/pubmed/8100652) | metadata signals extractable PD data (EC50) |
| `Naline_1994.pdf` | Naline E et al., Relaxant effects and durations of actio…, The European respiratory jo… (1994) | pd | 4 |  | [7914176](https://www.ncbi.nlm.nih.gov/pubmed/7914176) | metadata signals extractable PD data (EC50) |
| `Nials_1993.pdf` | Nials AT et al., Effects of beta-adrenoceptor agonists i…, British journal of pharmaco… (1993) | pd | 4 | [10.1111/j.1476-5381.1993.tb13929.x](https://doi.org/10.1111/j.1476-5381.1993.tb13929.x) | [7905340](https://www.ncbi.nlm.nih.gov/pubmed/7905340) | metadata signals extractable PD data (EC50) |
| `Schmidt_2000.pdf` | Schmidt D et al., The effect of the enantiomers of formot…, Naunyn-Schmiedeberg's archi… (2000) | pd | 4 | [10.1007/s002109900213](https://doi.org/10.1007/s002109900213) | [10763855](https://www.ncbi.nlm.nih.gov/pubmed/10763855) | metadata signals extractable PD data (EC50) |
| `Tran_2004.pdf` | Tran TM et al., Characterization of agonist stimulation…, Molecular pharmacology (2004) | pd | 4 | [10.1124/mol.65.1.196](https://doi.org/10.1124/mol.65.1.196) | [14722251](https://www.ncbi.nlm.nih.gov/pubmed/14722251) | metadata signals extractable PD data (EC50) |
| `Venkatasamy_2016.pdf` | Venkatasamy R et al., Novel relaxant effects of RPL554 on gui…, British journal of pharmaco… (2016) | pd | 4 | [10.1111/bph.13512](https://doi.org/10.1111/bph.13512) | [27174172](https://www.ncbi.nlm.nih.gov/pubmed/27174172) | metadata signals extractable PD data (Emax) |
| `Fricke-Galindo_2022.pdf` | Fricke-Galindo I et al., Current pharmacogenomic recommendations…, Expert review of respirator… (2022) | pgx | 8 | [10.1080/17476348.2022.2149496](https://doi.org/10.1080/17476348.2022.2149496) | [36416606](https://www.ncbi.nlm.nih.gov/pubmed/36416606) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Keam_2004.pdf` | Keam SJ et al., Tiotropium bromide. A review of its use…, Treatments in respiratory m… (2004) | pgx | 7 | [10.2165/00151829-200403040-00005](https://doi.org/10.2165/00151829-200403040-00005) | [15350163](https://www.ncbi.nlm.nih.gov/pubmed/15350163) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |

<sub>queue written 2026-12-11 17:22 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Anderson_2014 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of neutrophil reactivity, not a pharmacokinetic study of arformoterol. |
| popPK | Aparici_2012 | irrelevant | 0 | 0 | The paper is a pharmacological (pharmacodynamic) characterization of abediterol, not a pharmacokinetic study of arformoterol, and does not report quantitative disposition parameters (CL, V, Q, ka) for arformoterol. |
| popPK | Back_2020 | irrelevant | 0 | 0 | The study investigates the PK/PD of budesonide and formoterol, not arformoterol. |
| PGx | Back_2020 | not_relevant | 0 | 0 | The study investigated arformoterol in combination with budesonide but found that the ADRB2 genotype had no significant covariate effect on the pharmacokinetic, pharmacodynamic, or clinical outcome model parameters. |
| popPK | Bao_1998 | irrelevant | 0 | 0 | The paper reports in-vitro receptor binding and signaling data for formoterol, not population pharmacokinetic disposition parameters for arformoterol. |
| popPK | Bardou_1999 | irrelevant | 0 | 0 | The study is an in vitro pharmacological investigation of phosphodiesterase inhibitors and beta-agonists on myometrial contractions, containing no pharmacokinetic data for arformoterol. |
| popPK | Battram_2006 | irrelevant | 0 | 0 | The study characterizes the pharmacological profile of indacaterol, not the pharmacokinetic parameters of arformoterol. |
| popPK | Bellantuono_2008 | irrelevant | 0 | 0 | The study investigates adrenergic receptor subtypes in frog skin and does not contain pharmacokinetic parameters for arformoterol. |
| popPK | Berger_2014 | irrelevant | 0 | 0 | The study focuses on the bronchodilator effect (pharmacodynamics) of formoterol in children and does not report quantitative pharmacokinetic parameters such as clearance or volume of distribution. |
| popPK | Berlinski_2020 | irrelevant | 0 | 0 | This is a general review of aerosol therapy publications that does not report specific pharmacokinetic parameters for arformoterol. |
| PGx | Bianco_2021 | not_relevant | 0 | 0 | The paper is a clinical review discussing asthma management and budesonide-formoterol, but it does not contain any information regarding arformoterol or pharmacogenomics. |
| popPK | Bjermer_2013 | irrelevant | 0 | 0 | The study compares AZD3199 and formoterol (the racemate/prodrug precursor), but does not report quantitative pharmacokinetic parameters for the specific drug arformoterol. |
| PGx | Blake_2015 | not_relevant | 2 | 0 | The paper is a general review discussing the safety and adverse event risks associated with ADRB2 genotypes in the context of long-acting beta-agonists, but it does not report specific quantitative changes in pharmacokinetic or pharmacodynamic parameters of arformoterol. |
| PGx | Bleecker_2007 | not_relevant | 0 | 0 | The study investigates the effect of ADRB2 polymorphisms on response to formoterol and salmeterol, not arformoterol. |
| popPK | Boulton_1996 | irrelevant | 0 | 0 | no_text gate: only 51 chars of text extracted (&lt; 400) |
| popPK | Boulton_2002 | irrelevant | 0 | 0 | This is a review article focusing on beta2-agonist eutomers (primarily albuterol and formoterol) and does not report quantitative pharmacokinetic parameters for arformoterol. |
| popPK | Bouyssou_2010 | irrelevant | 0 | 0 | The paper studies olodaterol (using formoterol only as a comparator) and contains no pharmacokinetic data for arformoterol. |
| popPK | Brattsand_2022 | irrelevant | 0 | 0 | The paper is a review focused on inhaled corticosteroids (budesonide) and discusses formoterol only as a comparator in combination products, without providing PK parameters for arformoterol. |
| popPK | Brueggemann_2014 | irrelevant | 0 | 0 | The study is a mechanistic investigation of potassium channels and bronchodilation using formoterol (not arformoterol) as a pharmacological tool, with no pharmacokinetic parameters reported. |
| popPK | Bäckström_2016 | irrelevant | 2 | 0 | The study focuses on in vitro lung slice retention of various beta-agonists (including formoterol, but not explicitly arformoterol) and does not provide systemic PK parameters (CL, V, t1/2) for arformoterol. |
| popPK | Cazzola_2014 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of bronchial relaxation and does not report any pharmacokinetic parameters for arformoterol. |
| popPK | Cazzola_2015 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic synergistic interaction (bronchodilator effect) of aclidinium and formoterol, not the pharmacokinetics of arformoterol. |
| popPK | Chen_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for formoterol fumarate, not arformoterol, which is a distinct chemical entity (the R-enantiomer). |
| popPK | Cherrez-Ojeda_2023 | irrelevant | 0 | 0 | This is a clinical case report regarding small airway disease in a post-COVID patient, with no pharmacokinetic data for arformoterol. |
| popPK | Dalby_2009 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of budesonide and fluticasone, not arformoterol. |
| popPK | Darken_2018 | irrelevant | 0 | 0 | The study investigates formoterol (a different drug), not arformoterol, and the primary focus is on budesonide bioequivalence. |
| popPK | Davies_2011 | irrelevant | 0 | 0 | The study is an in vitro immunology investigation of budesonide and formoterol (a racemate, not arformoterol specifically) on viral immunity, with no pharmacokinetic parameter reporting. |
| popPK | Derks_1997 | irrelevant | 1 | 0 | The study investigates racemic formoterol, not the specific enantiomer arformoterol, and the provided text lacks the specific numeric PK parameter values. |
| popPK | Dierckx_2025 | irrelevant | 0 | 0 | The study investigates the effect of intrapulmonary percussive ventilation on inhaled drug deposition in COPD patients and does not report population-pharmacokinetic parameters (CL, V, etc.) for arformoterol. |
| popPK | Dissanayake_2023 | irrelevant | 0 | 0 | The study investigates fluticasone propionate/formoterol fumarate, not arformoterol, and thus does not provide PK parameters for the subject drug. |
| popPK | Donnelly_2010 | irrelevant | 0 | 0 | The study investigates the in vitro pharmacodynamic effects (cytokine release) of formoterol, not its population pharmacokinetics. |
| popPK | Dorinsky_2020 | irrelevant | 0 | 0 | The paper studies a budesonide/glycopyrrolate/formoterol combination for relative bioavailability, not the specific pharmacokinetic parameters (CL, V, etc.) of arformoterol. |
| popPK | Eklund_2008 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of formoterol (not arformoterol) and budesonide, so it does not report parameters for the subject drug arformoterol. |
| popPK | Elsinga_1998 | irrelevant | 0 | 0 | The paper is a review of PET ligands for beta-adrenoceptors and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for arformoterol. |
| popPK | Ewing_2008 | irrelevant | 0 | 0 | The study investigates formoterol, budesonide, and terbutaline in rat lungs, but does not report data for arformoterol. |
| PGx | Feng_2022 | not_relevant | 0 | 0 | The paper discusses diagnostic tests for asthma and does not mention arformoterol or any pharmacogenomic effects on PK/PD parameters. |
| popPK | Ferguson_2018 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for formoterol and glycopyrronium, not arformoterol. |
| popPK | Festic_2017 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy of inhaled budesonide/formoterol for ARDS prevention and reports no pharmacokinetic parameters. |
| popPK | Fioni_2025 | irrelevant | 0 | 0 | The study assesses pharmacokinetics for formoterol, glycopyrrolate, and beclomethasone dipropionate, but arformoterol is not the subject drug. |
| popPK | Fricke-Galindo_2022 | irrelevant | 0 | 0 | no_text gate: only 128 chars of text extracted (&lt; 400) |
| PGx | Fricke-Galindo_2022 | not_relevant | 0 | 0 | The paper is a review of biomarkers in chronic respiratory diseases and does not report specific pharmacogenomic effects on the PK/PD of arformoterol. |
| popPK | Gong_2022 | irrelevant | 0 | 0 | The paper is a pharmacodynamic model of LABA/LAMA efficacy in COPD and contains no pharmacokinetic parameters for arformoterol. |
| popPK | Govoni_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of formoterol (not arformoterol) and beclometasone in a fixed-dose combination, so arformoterol is not the subject drug. |
| popPK | Grekas_2014 | irrelevant | 0 | 0 | The study evaluates budesonide and formoterol, not arformoterol. |
| popPK | Gross_2008 | irrelevant | 0 | 0 | The paper investigates formoterol fumarate, not arformoterol. |
| popPK | Herbert_2019 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of bronchodilators in rat lung slices and does not report any pharmacokinetic parameters for arformoterol. |
| popPK | Houghton_2004 | irrelevant | 0 | 0 | The study focuses on formoterol, not arformoterol, and does not report specific PK parameter values for the subject drug. |
| popPK | Hu_2020 | irrelevant | 0 | 0 | The study investigates formoterol, not arformoterol, as the subject drug. |
| popPK | Huang_2014 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro pharmacological evaluation of novel dual agonists/inhibitors, not the pharmacokinetics of arformoterol. |
| popPK | Huang_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for budesonide, glycopyrrolate, and formoterol, but not for arformoterol. |
| popPK | Huber_2022 | irrelevant | 1 | 0 | The study evaluates lung function (pharmacodynamics) in COPD patients using formoterol, not arformoterol, and does not provide quantitative pharmacokinetic parameters for arformoterol. |
| popPK | Jacobson_2018 | irrelevant | 0 | 0 | The paper is a review/opinion on the safety of LABAs and enantiomers, containing no quantitative pharmacokinetic parameter values for arformoterol. |
| popPK | Jacobson_2019 | irrelevant | 0 | 0 | The paper reports urinary concentrations of formoterol for doping control, not population pharmacokinetic parameters (CL, V, Q, ka) for arformoterol. |
| popPK | Jeppsson_1989 | irrelevant | 0 | 0 | The study is an in vitro pharmacodynamic investigation of bronchodilator duration of action, not a pharmacokinetic study reporting quantitative disposition parameters for arformoterol. |
| popPK | Jessen_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of salmeterol, not arformoterol. |
| popPK | Jiang_2025 | irrelevant | 0 | 0 | The study is a clinical trial comparing bronchodilator efficacy in COPD and does not report any pharmacokinetic parameters for arformoterol. |
| popPK | Jones_2012 | irrelevant | 0 | 0 | The study evaluates PK prediction methodologies for salmeterol, salbutamol, formoterol, and others, but does not include arformoterol as a subject drug. |
| popPK | Karadas_2007 | irrelevant | 0 | 0 | The study is an in-vitro pharmacodynamic investigation of receptor-mediated vascular relaxation and is not a pharmacokinetic study. |
| popPK | Keam_2004 | irrelevant | 0 | 0 | no_text gate: only 84 chars of text extracted (&lt; 400) |
| PGx | Keam_2004 | not_relevant | 0 | 0 | The paper reviews tiotropium bromide for COPD and does not discuss arformoterol or pharmacogenomic effects on its PK/PD. |
| popPK | Kerwin_2018 | irrelevant | 0 | 0 | The paper studies budesonide and formoterol, not arformoterol. |
| popPK | Kharidia_2008 | irrelevant | 3 | 2 | The study reports only exposure metrics (Cmax, AUC) and PK/PD correlations, but does not report quantitative disposition parameters such as clearance (CL), volume of distribution (V), or absorption rate (ka). |
| PGx | Kong_2022 | not_relevant | 0 | 0 | The paper is a study protocol for a trial involving formoterol (not arformoterol) and does not report results on pharmacokinetic or pharmacodynamic parameters. |
| PGx | Korenblat_2010 | not_relevant | 0 | 0 | The paper discusses formoterol in a combination inhaler and mentions pharmacogenetics generally, but it does not report specific pharmacogenomic effects on the PK or PD parameters of arformoterol. |
| popPK | Kosoglou_2013 | irrelevant | 1 | 0 | The paper evaluates mometasone furoate and formoterol fumarate (not arformoterol), and the provided evidence contains only GMR ratios rather than absolute quantitative disposition parameters like CL or V for the target drug. |
| popPK | Kosoglou_2014 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of mometasone furoate, with formoterol (the enantiomer of arformoterol) serving only as a co-administered component of the inhaler. |
| popPK | Kosoglou_2014_2 | irrelevant | 0 | 0 | The study evaluates formoterol fumarate, not arformoterol, and focuses on bioequivalence of AUC/Cmax rather than specific PK parameter estimation for arformoterol. |
| popPK | Kume_2018 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on receptor crosstalk in guinea pig smooth muscle and does not report any pharmacokinetic parameters for arformoterol (which is not even mentioned, only its isomer formoterol). |
| popPK | Kuna_2015 | irrelevant | 0 | 0 | The study investigates beclometasone dipropionate and formoterol fumarate, not arformoterol, and does not report quantitative disposition parameters for the subject drug. |
| popPK | Kuna_2022 | irrelevant | 2 | 1 | The study investigates formoterol fumarate, not arformoterol, and provides only a comparative AUC ratio for formoterol rather than specific disposition parameters (CL, V) for the target drug. |
| popPK | Lal_2015 | irrelevant | 0 | 0 | The paper is a review of aclidinium and formoterol, not arformoterol, and contains no quantitative PK parameters. |
| popPK | Lecaillon_1999 | irrelevant | 0 | 0 | The study evaluates formoterol (the racemate), not arformoterol (the single enantiomer) as the primary subject, and does not report specific quantitative PK parameters for arformoterol. |
| popPK | Leemans_2012 | irrelevant | 0 | 0 | The study is an in vitro pharmacological investigation of bronchial smooth muscle relaxation and does not report pharmacokinetic disposition parameters for arformoterol. |
| popPK | Lemoine_1992 | irrelevant | 0 | 0 | The paper is a pharmacological study in guinea pigs focusing on receptor binding and mechanism of action, not a pharmacokinetic study, and it evaluates racemic formoterol rather than the specific enantiomer arformoterol. |
| popPK | Lemoine_1993 | irrelevant | 0 | 0 | The study is an in-vitro pharmacodynamic and binding assay on guinea pig tissue, not a pharmacokinetic study, and does not report any disposition parameters for arformoterol. |
| popPK | Liang_2014 | irrelevant | 0 | 0 | The study investigates macrophage phagocytosis in asthma and uses formoterol (not arformoterol) only as an in-vitro experimental agent, reporting no pharmacokinetic parameters. |
| popPK | Lindén_1993 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological experiment on isolated guinea pig trachea focusing on relaxant potency and efficacy, not pharmacokinetic parameters like clearance or volume. |
| popPK | Lipworth_1999 | irrelevant | 0 | 0 | The study investigates genetic polymorphism effects on beta2-adrenoceptor function and the acute bronchoprotective effect of formoterol, containing no pharmacokinetic disposition parameters for arformoterol. |
| popPK | Lähelmä_2015 | irrelevant | 1 | 1 | The study focuses on budesonide and formoterol (the R-enantiomer), not arformoterol (the S-enantiomer), and no pharmacokinetic parameters for arformoterol are reported. |
| popPK | Maes_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of formoterol (not arformoterol) in combination with budesonide and glycopyrronium; arformoterol is not the subject drug. |
| popPK | Maignan_2001 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of formoterol on noradrenaline release and does not report pharmacokinetic parameters for arformoterol. |
| popPK | Marchini_2019 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of drug interactions in bronchial smooth muscle cells, not a pharmacokinetic study, and does not report any disposition parameters for arformoterol. |
| popPK | Marzo_2000 | irrelevant | 0 | 0 | The study investigates formoterol fumarate, not arformoterol, and only reports urinary excretion data for the comparator drug. |
| popPK | McGraw_2001 | irrelevant | 0 | 0 | The study focuses on alveolar fluid clearance in transgenic mice and uses formoterol (not arformoterol) as a physiological probe, with no pharmacokinetic parameters reported. |
| popPK | Mehta_2018 | irrelevant | 0 | 0 | The paper reports population PK parameters for fluticasone furoate, umeclidinium, and vilanterol, but does not report pharmacokinetic data for the target drug arformoterol. |
| popPK | Melloni_1992 | irrelevant | 0 | 0 | The study investigates mucociliary clearance and airway resistance (pharmacodynamics/function) rather than reporting pharmacokinetic parameters for arformoterol. |
| popPK | Meyer_2011 | irrelevant | 0 | 0 | The paper is a clinical study on mucus clearance in COPD patients and does not report pharmacokinetic parameters for arformoterol. |
| popPK | Mhanna_2007 | irrelevant | 0 | 0 | The paper is an in vitro mechanistic study on airway relaxation and does not report pharmacokinetic parameters for arformoterol. |
| popPK | Miller_2016 | irrelevant | 1 | 0 | The study reports toxicokinetic parameters (uptake/elimination rate constants and BCF) for formoterol in an aquatic invertebrate (Gammarus pulex), not population-pharmacokinetic parameters (CL, V, etc.) for the drug arformoterol. |
| popPK | Naline_1994 | irrelevant | 0 | 0 | The study is an in-vitro pharmacodynamics experiment on isolated human bronchi, not a pharmacokinetic study, and does not report PK parameters for arformoterol. |
| popPK | Naline_2007 | irrelevant | 0 | 0 | The study reports in vitro pharmacodynamic potency and onset of action on isolated human bronchi, not pharmacokinetic disposition parameters for arformoterol. |
| popPK | Nials_1993 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacology study measuring relaxant potency and duration of action, not a pharmacokinetic study of arformoterol. |
| popPK | Pandya_2026 | irrelevant | 0 | 0 | The paper studies formoterol fumarate (a different drug, often a salt/prodrug form) in a bioequivalence/comparative inhalation study, not arformoterol. |
| popPK | Panunzi_2022 | irrelevant | 0 | 0 | The study models the pharmacokinetics and pharmacodynamics of formoterol, not arformoterol. |
| popPK | Petzold_2008 | irrelevant | 0 | 0 | The study investigates formoterol, not arformoterol (the S-enantiomer). |
| popPK | Po_2010 | irrelevant | 0 | 0 | The study evaluates formoterol fumarate, a racemic mixture, rather than arformoterol specifically, and the subject drug is different. |
| popPK | Quinn_2014 | irrelevant | 0 | 0 | The study focuses on formoterol fumarate, not arformoterol, and reports efficacy (spirometry) rather than quantitative PK parameters for the target drug. |
| popPK | Ramadan_2016 | irrelevant | 0 | 0 | The paper is a review of olodaterol, a different drug, and does not report pharmacokinetic parameters for arformoterol. |
| popPK | Reisner_2017 | irrelevant | 0 | 0 | The study investigates formoterol fumarate, not arformoterol, and provides no quantitative PK parameters for arformoterol. |
| popPK | Reisner_2018 | irrelevant | 0 | 0 | The study investigates glycopyrronium and formoterol, not arformoterol, which is a different drug. |
| popPK | Rony_2024 | irrelevant | 0 | 0 | The study focuses on formoterol fumarate, not arformoterol, and does not report quantitative PK parameters for the target drug arformoterol. |
| popPK | Saari_2002 | irrelevant | 0 | 0 | The study reports the pharmacokinetics of beclomethasone dipropionate (BMD) liposomes, with formoterol used only as a co-administered agent to test its effect on deposition. |
| PGx | Sayers_2009 | not_relevant | 1 | 1 | The study investigates pharmacogenomics for indacaterol, not arformoterol. |
| popPK | Schmid_2015 | irrelevant | 0 | 0 | The paper investigates the mechanism of roflumilast on mucociliary function and does not report pharmacokinetic parameters for arformoterol, which is only mentioned as a co-agent in an in vitro setting. |
| popPK | Schmidt_2000 | irrelevant | 0 | 0 | The study investigates in vitro pharmacodynamics (smooth muscle relaxation) of formoterol enantiomers, not pharmacokinetics, and contains no PK parameters for arformoterol. |
| popPK | Scola_2004 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics (desensitization) of beta-agonists on mast cells in vitro and does not report pharmacokinetic parameters for arformoterol. |
| popPK | Scola_2009 | irrelevant | 0 | 0 | The study is an in vitro mechanistic study on indacaterol and mast cells, containing no pharmacokinetic parameters for arformoterol. |
| popPK | Singh_2008 | irrelevant | 0 | 0 | The study focuses on formoterol (not arformoterol) and beclomethasone dipropionate, and does not report quantitative population PK parameters (CL, V, ka) for arformoterol. |
| popPK | Singh_2017 | irrelevant | 0 | 0 | The study focuses on glycopyrronium bromide and formoterol fumarate, not arformoterol, and reports no quantitative PK parameters for arformoterol. |
| PGx | Somers_2007 | not_relevant | 0 | 0 | The paper studies general drug-metabolizing enzymes in lung vs liver and does not report pharmacogenomic effects on arformoterol PK/PD parameters. |
| popPK | Song_2011 | irrelevant | 0 | 0 | The study is a mechanistic/pharmacodynamic evaluation of arformoterol's effect on chlorine-induced airway hyperreactivity in mice, and it does not report any quantitative pharmacokinetic parameters (CL, V, t1/2, etc.) for the drug. |
| popPK | Soulele_2018 | irrelevant | 1 | 0 | The study analyzes the PK of the budesonide/formoterol combination, with formoterol being the comparator/second drug rather than arformoterol, and no specific numeric values for arformoterol are provided. |
| popPK | Summerhill_2008 | irrelevant | 0 | 0 | The study is an in-vitro receptor assay measuring persistence of action, not a pharmacokinetic study, and does not report PK parameters for arformoterol. |
| PGx | Tan_1997 | not_relevant | 2 | 0 | The study explicitly states that the reversal of subsensitivity by corticosteroids is independent of beta2-AR polymorphism, and reports no specific pharmacogenomic effect sizes for genotypes. |
| popPK | Tan_1998 | irrelevant | 0 | 0 | The study investigates beta2-adrenoceptor subsensitivity and downregulation (pharmacodynamics/pharmacology) in response to formoterol, not pharmacokinetic disposition parameters (CL, V, t1/2) for arformoterol. |
| popPK | Tang_2020 | irrelevant | 0 | 0 | The study focuses on lung function and symptom control using formoterol (not arformoterol) and reports no pharmacokinetic parameters. |
| popPK | Taylor_2010 | irrelevant | 0 | 0 | The study investigates macrophage phagocytosis in COPD and uses formoterol (the prodrug of arformoterol) only as a non-pharmacokinetic control agent, reporting no PK parameters. |
| popPK | Topalkara_2006 | irrelevant | 0 | 0 | The study is an in vitro pharmacological investigation of drug efficacy on bovine tissue, containing no pharmacokinetic parameters such as clearance or volume of distribution. |
| popPK | Tran_2004 | irrelevant | 0 | 0 | The paper describes receptor phosphorylation kinetics and agonist efficacy in cell lines (in vitro), containing no pharmacokinetic parameters such as clearance or volume for arformoterol. |
| popPK | Tronde_2008 | irrelevant | 0 | 0 | The study reports pharmacokinetics for budesonide and formoterol, not arformoterol. |
| popPK | Ufuk_2015 | irrelevant | 0 | 0 | This is an in-vitro study of cellular uptake and lysosomal sequestration in alveolar macrophages, not a population-pharmacokinetic study reporting systemic disposition parameters (CL, V, Q) for arformoterol. |
| popPK | Venkatasamy_2016 | irrelevant | 0 | 0 | The study is an in-vitro pharmacodynamic assessment of RPL554 on guinea pig tracheal smooth muscle, with no pharmacokinetic modeling or disposition parameters for arformoterol. |
| popPK | Wallman_2022 | irrelevant | 0 | 0 | The study uses formoterol (not arformoterol) in dogs as a reference compound for cardiovascular modeling, not for arformoterol PK parameter estimation. |
| popPK | Wolthers_2016 | irrelevant | 0 | 0 | The paper is a review of budesonide/formoterol for asthma treatment and contains no pharmacokinetic parameter values for arformoterol. |
| popPK | Xing_2021 | irrelevant | 0 | 0 | The paper describes the design, synthesis, and in vitro/in situ activity of novel β2-agonists (B05 and C08), and does not report pharmacokinetic parameters for arformoterol. |
| popPK | Yurtcu_2006 | irrelevant | 0 | 0 | The study is an in vitro pharmacological investigation of myometrial contractions and second messengers, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Zhang_2000 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of formoterol (the racemic parent, not the R-enantiomer arformoterol) glucuronidation, not a pharmacokinetic study reporting disposition parameters for arformoterol. |
| popPK | Zhang_2002 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of formoterol (the racemic mixture), not arformoterol (the single enantiomer). |
| popPK | Zhang_2022 | irrelevant | 2 | 0 | The study evaluates a fixed-dose combination of aclidinium and formoterol, but arformoterol (the specific subject drug) is not the analyte; only total formoterol (which includes both enantiomers or is not specified as arformoterol exclusively) and aclidinium are measured, and no specific PK parameters (CL, V) for arformoterol are reported. |
| PGx | Zhu_2026 | not_relevant | 2 | 5 | The study investigates budesonide/formoterol, not arformoterol, and reports associations with clinical response rather than specific PK/PD parameters for arformoterol. |
| popPK | de_2011 | irrelevant | 0 | 0 | The study investigates the drug-drug interaction between roflumilast and formoterol (a different drug, not arformoterol) and does not report pharmacokinetic parameters for arformoterol. |
| popPK | van_1998 | irrelevant | 1 | 1 | The study reports pharmacokinetic parameters for formoterol, not arformoterol. |
| popPK | van_1999 | irrelevant | 0 | 0 | The study focuses on formoterol (the racemate or unspecified isomer) and theophylline, not arformoterol (the S-enantiomer), and reports PK/PD parameters for the wrong drug. |
| popPK | van_2024 | irrelevant | 0 | 0 | The paper is a model-based meta-analysis of reliever medication use in asthma and does not contain pharmacokinetic parameters for arformoterol. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Barformoterol%5D&amp;body=Drug%3A%20arformoterol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_arformoterol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-11 17:11 UTC</sub>
