<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06A&quot;,&quot;href&quot;:&quot;atc/N06A.md&quot;},{&quot;label&quot;:&quot;gepirone&quot;}]"></div>

# gepirone

- **generic name:** gepirone
- **ATC codes:** `N06AX19`
- **DrugBank:** [DB12184](https://go.drugbank.com/drugs/DB12184) · **PubChem:** [CID 55191](https://pubchem.ncbi.nlm.nih.gov/compound/55191)
- **molar mass:** 359.474 g/mol (C19H29N5O2) — DrugBank
- **groups:** approved

## About

Gepirone is an antidepressant and anxiolytic used to treat major depressive disorder. It is given as an oral tablet, specifically in an extended-release form. It is authorized in the United States for the treatment of major depressive disorder.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q2650256](https://www.wikidata.org/wiki/Q2650256), [Wikipedia](https://en.wikipedia.org/wiki/Gepirone?oldid=1370241527) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Matheson_1994_spontaneously_discharging_serotonergic_neurons](drugs/drug_gepirone/pd_Matheson_1994_spontaneously_discharging_serotonergic_neurons.md) | spontaneously discharging serotonergic neurons ← gepirone · direct sigmoid Emax (Hill) effect | — | Matheson GK et al., The effects of azapirones on serotonin1…, General pharmacology (1994) | [10.1016/0306-3623(94)90245-3](https://doi.org/10.1016/0306-3623(94)90245-3) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [McMillen_1987_displacement_of_3H_5HT_from_the_5HT1a_binding_site](drugs/drug_gepirone/pd_McMillen_1987_displacement_of_3H_5HT_from_the_5HT1a_binding_.md) | displacement of [3H]-5HT from the 5HT1a binding site ← gepirone · inhibition effect | — | McMillen BA et al., Effects of gepirone, an aryl-piperazine…, Naunyn-Schmiedeberg's archi… (1987) | [10.1007/BF00165563](https://doi.org/10.1007/BF00165563) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (bird), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">bird</span> | [Nader_1993_schedule_controlled_behavior](drugs/drug_gepirone/pd_Nader_1993_schedule_controlled_behavior.md) | schedule-controlled behavior ← gepirone · direct Emax (saturable) effect | — | Nader MA et al., Interactions of buspirone or gepirone w…, Behavioural pharmacology (1993) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=gepirone).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: HTR1A (partial agonist), HTR1A (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-23 22:10 | 0:02 | 0/0/0 | 3/0/0 | 0/0/0 | 225/61 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 48 matched, 48 returned
- **screened:** 2  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_9 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Johnson_1996.pdf` | Johnson EA et al., The anxiolytic serotonin 5-HT1A recepto…, Behavioural brain research (1996) | pd | 5 | [10.1016/0166-4328(96)00123-4](https://doi.org/10.1016/0166-4328(96)00123-4) | [8788529](https://www.ncbi.nlm.nih.gov/pubmed/8788529) | metadata signals extractable PD data (EC50) |
| `Yang_2025.pdf` | Yang Z et al., Ketoconazole Inhibition of Gepirone Bio…, Journal of clinical pharmac… (2025) | pd | 5 | [10.1002/jcph.70059](https://doi.org/10.1002/jcph.70059) | [40536342](https://www.ncbi.nlm.nih.gov/pubmed/40536342) | metadata signals extractable PD data (IC50) |
| `Claustre_1991.pdf` | Claustre Y et al., Potential mechanisms involved in the ne…, Journal of neurochemistry (1991) | pd | 4 | [10.1111/j.1471-4159.1991.tb11422.x](https://doi.org/10.1111/j.1471-4159.1991.tb11422.x) | [1848278](https://www.ncbi.nlm.nih.gov/pubmed/1848278) | metadata signals extractable PD data (IC50) |
| `Okada_1989.pdf` | Okada F et al., Pertussis toxin attenuates 5-hydroxytry…, Journal of neurochemistry (1989) | pd | 4 | [10.1111/j.1471-4159.1989.tb09209.x](https://doi.org/10.1111/j.1471-4159.1989.tb09209.x) | [2523468](https://www.ncbi.nlm.nih.gov/pubmed/2523468) | metadata signals extractable PD data (EC50) |
| `Scott_1994.pdf` | Scott PA et al., Differential induction of 5-HT1A-mediat…, The Journal of pharmacology… (1994) | pd | 4 |  | [8035316](https://www.ncbi.nlm.nih.gov/pubmed/8035316) | metadata signals extractable PD data (EC50) |
| `Yocca_1992.pdf` | Yocca FD et al., Lack of apparent receptor reserve at po…, Molecular pharmacology (1992) | pd | 4 |  | [1352034](https://www.ncbi.nlm.nih.gov/pubmed/1352034) | metadata signals extractable PD data (EC50) |
| `DeBattista_2024.pdf` | DeBattista C et al., The Black Book of Psychotropic Dosing a…, Psychopharmacology bulletin (2024) | pgx | 7 | [10.64719/pb.4493](https://doi.org/10.64719/pb.4493) | [38993656](https://www.ncbi.nlm.nih.gov/pubmed/38993656) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Greenblatt_2003.pdf` | Greenblatt DJ et al., Human cytochromes mediating gepirone bi…, Biopharmaceutics & drug dis… (2003) | pgx | 7 | [10.1002/bdd.340](https://doi.org/10.1002/bdd.340) | [12619053](https://www.ncbi.nlm.nih.gov/pubmed/12619053) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Caccia_2004.pdf` | Caccia S, Metabolism of the newest antidepressant…, IDrugs : the investigationa… (2004) | pgx | 5 |  | [15057659](https://www.ncbi.nlm.nih.gov/pubmed/15057659) | metadata signals extractable PGX data (CYP2C19) |

<sub>queue written 2026-11-23 22:10 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bohmaker_1993 | irrelevant | 0 | 0 | The study reports neuropharmacological effects on receptor sensitivity, not pharmacokinetic disposition parameters for gepirone. |
| PGx | Bohmaker_1993 | not_relevant | 0 | 0 | The paper reports pharmacological desensitization effects in animal models, not pharmacogenomic effects on PK/PD parameters. |
| popPK | Caccia_2004 | irrelevant | 0 | 0 | The paper is a review of metabolism mechanisms (CYP isoforms) and does not report quantitative pharmacokinetic parameters for gepirone. |
| PGx | Caccia_2004 | not_relevant | 3 | 2 | The text only states that gepirone metabolism involves CYP3A4 and CYP2D6 without reporting any specific gene variant or genotype that alters its PK/PD parameters. |
| popPK | Callahan_1997 | irrelevant | 0 | 0 | The study is a behavioral pharmacology experiment in rats assessing the discriminative stimulus properties of cocaine, not a pharmacokinetic study, and reports no disposition parameters for gepirone. |
| PD | Callahan_1997 | not_relevant | 2 | 1 | The paper reports qualitative behavioral observations (lack of effect) for gepirone in a drug discrimination paradigm, but provides no numeric concentration-effect or dose-response parameters (e.g., ED50, Emax) for gepirone itself. |
| PGx | Callahan_1997 | not_relevant | 0 | 0 | The study investigates pharmacological interactions in rats without involving genetic variation or human pharmacogenomics. |
| popPK | Claustre_1991 | irrelevant | 0 | 0 | no_text gate: only 163 chars of text extracted (&lt; 400) |
| PGx | Claustre_1991 | not_relevant | 0 | 0 | The paper investigates receptor coupling mechanisms in rat hippocampus and does not involve gepirone or human pharmacogenomics. |
| popPK | DeBattista_2024 | irrelevant | 0 | 0 | no_text gate: only 52 chars of text extracted (&lt; 400) |
| PD | DeBattista_2024 | not_relevant | 0 | 0 | The text is a general review of new psychotropic drugs and mentions gepirone's mechanism and approval history, but it does not report any pharmacokinetic data, exposure-response analysis, or numeric pharmacodynamic parameters (e.g., Emax, EC50) for gepirone. |
| PGx | DeBattista_2024 | not_relevant | 0 | 0 | The provided text consists only of the book title and contains no specific data regarding gepirone pharmacokinetics or pharmacogenomics. |
| popPK | Eison_1986 | irrelevant | 0 | 0 | The paper describes serotonergic mechanisms and behavioral effects of gepirone in rats but contains no quantitative pharmacokinetic parameters (e.g., clearance, volume, half-life). |
| PD | Eison_1986 | not_relevant | 3 | 0 | The text describes a qualitative shift in the dose-response curve but does not provide numeric PD parameters or extractable data. |
| PGx | Eison_1986 | not_relevant | 0 | 0 | The paper discusses serotonergic mechanisms and behavioral pharmacology in animal models, but does not report pharmacogenomic effects of genetic variants on PK or PD parameters for gepirone. |
| popPK | Gałka_2025 | irrelevant | 2 | 0 | Narrative review of gepirone's pharmacology with no original PK parameter values reported. |
| popPK | Greenblatt_2003 | irrelevant | 0 | 0 | no_text gate: only 86 chars of text extracted (&lt; 400) |
| PGx | Greenblatt_2003 | not_relevant | 4 | 5 | The study characterizes human CYP enzyme involvement in gepirone metabolism but does not report a specific pharmacogenomic effect of a gene variant or genotype on a PK parameter. |
| popPK | Haddjeri_1999 | irrelevant | 0 | 0 | The study investigates flesinoxan's effects on serotonin neurotransmission in rats, mentioning gepirone only as a comparator with no PK data. |
| PD | Haddjeri_1999 | not_relevant | 1 | 0 | The paper focuses on flesinoxan and only qualitatively mentions gepirone as a comparison for tonic activation, without providing any numeric PD parameters or exposure-response data for gepirone. |
| PGx | Haddjeri_1999 | not_relevant | 0 | 0 | The study reports pharmacodynamic effects of flesinoxan (not gepirone) and contains no gene variant data. |
| popPK | Johnson_1996 | irrelevant | 0 | 0 | no_text gate: only 141 chars of text extracted (&lt; 400) |
| PGx | Johnson_1996 | not_relevant | 0 | 0 | The paper studies gepirone's effect on tyrosine hydroxylation in rats, not human pharmacogenomic effects on its PK/PD parameters. |
| popPK | Konstantakopoulos_2025 | irrelevant | 2 | 0 | The paper is a narrative review/case history of gepirone's discovery and development without specific quantitative pharmacokinetic parameter values (CL, V, etc.) in the provided evidence. |
| PD | Konstantakopoulos_2025 | not_relevant | 2 | 1 | The text is a high-level review of gepirone's discovery and development, mentioning its pharmacodynamic profile qualitatively but providing no numeric PD parameters, concentration-effect curves, or specific exposure-response data. |
| PGx | Konstantakopoulos_2025 | not_relevant | 0 | 0 | The paper is a general review of gepirone's discovery and clinical development, containing no information on pharmacogenomics or gene-specific effects on PK/PD. |
| popPK | Matheson_1994 | irrelevant | 0 | 0 | The study is a pharmacological/functional assay measuring ED50 values on neurons, not a pharmacokinetic study reporting quantitative disposition parameters like clearance or volume. |
| PGx | Matheson_1994 | not_relevant | 0 | 0 | The paper describes the pharmacological effects of gepirone on neurons in an animal model but does not investigate the impact of genetic variants on these parameters. |
| popPK | McMillen_1987 | irrelevant | 1 | 0 | The study focuses on behavioral and neurophysiological mechanisms (aggression, neurotransmission, receptor binding) rather than pharmacokinetic disposition parameters like clearance or volume. |
| PGx | McMillen_1987 | not_relevant | 0 | 0 | The paper describes the pharmacodynamic effects of gepirone in animal models but does not investigate any genetic variants or pharmacogenomic factors. |
| popPK | Millan_1991 | irrelevant | 0 | 0 | The paper is a pharmacodynamic study on opioid antinociception in rodents, reporting receptor interaction data but no pharmacokinetic parameters for gepirone. |
| PGx | Millan_1991 | not_relevant | 0 | 0 | The study examines the pharmacodynamic interaction of 5-HT1A partial agonists on opioid antinociception in animals, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of gepirone. |
| popPK | Nader_1993 | irrelevant | 0 | 0 | This is a behavioral pharmacology study in pigeons examining interactions with nicotine, not a pharmacokinetic study reporting disposition parameters for gepirone. |
| PGx | Nader_1993 | not_relevant | 0 | 0 | The study investigates drug-drug interactions in pigeons without any genetic variation or pharmacogenomic analysis. |
| popPK | Nader_1994 | irrelevant | 0 | 0 | The study is a behavioral pharmacology investigation of discriminative stimulus effects in monkeys and does not report any pharmacokinetic disposition parameters (CL, V, ka, etc.) for gepirone. |
| PGx | Nader_1994 | not_relevant | 0 | 0 | The study investigates pharmacodynamic interactions in rhesus monkeys and does not report any pharmacogenomic (gene variant) effects on gepirone's PK or PD. |
| popPK | Okada_1989 | irrelevant | 0 | 0 | no_text gate: only 157 chars of text extracted (&lt; 400) |
| PGx | Okada_1989 | not_relevant | 0 | 0 | The paper investigates the effect of pertussis toxin on serotonin receptor signaling in rat tissues, which is unrelated to gepirone pharmacogenomics or human PK/PD parameters. |
| popPK | Sanger_1989 | irrelevant | 0 | 0 | The study is a behavioral pharmacology experiment (passive avoidance test) reporting latency data, not pharmacokinetic disposition parameters. |
| PD | Sanger_1989 | not_relevant | 2 | 1 | The paper describes qualitative dose-response observations (e.g., bell-shaped curve for 8-OH-DPAT) but does not provide numeric PD parameters or extractable concentration-effect data for gepirone. |
| PGx | Sanger_1989 | not_relevant | 0 | 0 | The paper investigates the pharmacodynamic effects of various serotonergic compounds on rat behavior but does not examine gene variants or genotypes (pharmacogenomics). |
| popPK | Scott_1994 | irrelevant | 0 | 0 | no_text gate: only 106 chars of text extracted (&lt; 400) |
| PGx | Scott_1994 | not_relevant | 0 | 0 | The paper investigates the differential induction of 5-HT1A responses by three agonists but does not involve gepirone or report any pharmacogenomic effects on PK/PD parameters. |
| popPK | Söderpalm_1989 | irrelevant | 0 | 0 | This is a behavioral pharmacology study (Montgomery's conflict test in rats) investigating anxiolytic effects, not a pharmacokinetic study, and it reports no quantitative disposition parameters (CL, V, t1/2, etc.) for gepirone. |
| PGx | Söderpalm_1989 | not_relevant | 0 | 0 | The paper describes preclinical animal anxiety models and does not report pharmacogenomic effects (gene variants/genotypes) on pharmacokinetic or pharmacodynamic parameters in humans. |
| popPK | Söderpalm_1990 | irrelevant | 0 | 0 | The study is a behavioral pharmacology investigation of serotonergic mechanisms in rats and does not report any pharmacokinetic parameters for gepirone. |
| PD | Söderpalm_1990 | not_relevant | 2 | 0 | The paper describes qualitative dose-response trends (biphasic effects) in an animal model but does not provide numeric PD parameters, concentration-effect curves, or quantitative PK/PD modeling data. |
| PGx | Söderpalm_1990 | not_relevant | 0 | 0 | The paper investigates behavioral pharmacology and serotonergic mechanisms in animal models, not pharmacogenomic effects on PK or PD parameters. |
| popPK | Tandon_2004 | irrelevant | 0 | 0 | The study focuses on the design and in vitro metabolism (CYP3A4 stability) of new arylpiperazine ligands, with gepirone used only as a reference structure rather than as the subject of a quantitative pharmacokinetic parameter study. |
| PGx | Tandon_2004 | not_relevant | 0 | 0 | The paper focuses on the chemical design and synthesis of new analogs and their in vitro properties, not on human genetic variations affecting gepirone's PK or PD. |
| PGx | Tay_1993 | not_relevant | 0 | 0 | The paper investigates the effect of food on gepirone pharmacokinetics, not the effect of genetic variants or genotypes. |
| popPK | Timmer_2003 | relevant | 9 | 2 | The study reports quantitative PK parameters (Cmax, Tmax, AUC) for gepirone, but specific disposition parameters like clearance (CL) and volume (V) are not explicitly provided in the text. |
| PGx | Timmer_2003 | not_relevant | 0 | 0 | The paper compares pharmacokinetics of immediate-release vs extended-release formulations without assessing the impact of genetic variants or genotypes. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | no_text gate: only 98 chars of text extracted (&lt; 400) |
| PD | Yang_2025 | not_relevant | 3 | 2 | The paper reports in vitro enzyme inhibition (IC50) and in vivo pharmacokinetic interaction (exposure changes), but does not report a pharmacodynamic (concentration-effect) relationship for gepirone itself. |
| PGx | Yang_2025 | not_relevant | 0 | 0 | The paper focuses on drug-drug interactions (ketoconazole inhibition) rather than the effect of a gene variant or genotype on gepirone pharmacokinetics. |
| popPK | Yocca_1992 | irrelevant | 0 | 0 | no_text gate: only 158 chars of text extracted (&lt; 400) |
| PD | Yocca_1992 | not_relevant | 0 | 0 | The study is an in vitro receptor binding and functional assay analysis using irreversible antagonism to determine receptor reserve; it does not report in vivo pharmacokinetic or pharmacodynamic exposure-response relationships for gepirone. |
| PGx | Yocca_1992 | not_relevant | 0 | 0 | The paper investigates 5-HT1A receptor reserve in rat hippocampal membranes and does not report pharmacogenomic effects on PK/PD parameters for gepirone. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgepirone%5D&amp;body=Drug%3A%20gepirone%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_gepirone%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
