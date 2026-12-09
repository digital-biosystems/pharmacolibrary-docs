<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N01A&quot;,&quot;href&quot;:&quot;atc/N01A.md&quot;},{&quot;label&quot;:&quot;sevoflurane&quot;}]"></div>

# sevoflurane

- **generic name:** sevoflurane
- **ATC codes:** `N01AB08`
- **DrugBank:** [DB01236](https://go.drugbank.com/drugs/DB01236) · **PubChem:** [CID 5206](https://pubchem.ncbi.nlm.nih.gov/compound/5206)
- **molar mass:** 200.0548 g/mol (C4H3F7O) — DrugBank
- **groups:** approved, investigational, vet_approved

## About

Sevoflurane is a halogenated general anesthetic used to induce and maintain unconsciousness during surgical procedures. It is administered by inhalation, typically via a vaporizer, or through the nose in specific clinical settings. The medication is widely adopted in healthcare systems globally and appears on the WHO list of essential medicines.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q419394](https://www.wikidata.org/wiki/Q419394), [Wikipedia](https://en.wikipedia.org/wiki/Sevoflurane?oldid=1385076769) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| sevoflurane | parent | 200.055 | C4H3F7O | DrugBank | [5206](https://pubchem.ncbi.nlm.nih.gov/compound/5206) | Morse_2024_PAGE, Shin_2014 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C6_cl_magnitude failed (ratio None)</sub> | [Morse_2024_PAGE_reference](drugs/drug_sevoflurane/Sevoflurane_Morse2024_reference.md) | — | 2-compartment (no model) | 9 | James D Morse et al., Sevoflurane Pharmacokinetics and Pharma…, PAGE (2024) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [Shin_2014_nlmixr2lib](drugs/drug_sevoflurane/Sevoflurane_Shin2014_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Shin (2014) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--blue">Simulated</span> | [Morse_2024_PAGE_BIS](drugs/drug_sevoflurane/pd_Morse_2024_PAGE_BIS.md) | bispectral index ← sevoflurane · direct sigmoid Emax (Hill) effect | — | James D Morse et al., Sevoflurane Pharmacokinetics and Pharma…, PAGE (2024) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Goel_2019_intravenous_cannulation_attempt_and_movement](drugs/drug_sevoflurane/pd_Goel_2019_intravenous_cannulation_attempt_and_movement.md) | intravenous cannulation attempt and movement ← sevoflurane · categorical (graded) response model | — | Goel N et al., Sevoflurane EC50 for intravenous cannul…, Acta anaesthesiologica Scan… (2019) | [10.1111/aas.13363](https://doi.org/10.1111/aas.13363) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Han_2010_QTc](drugs/drug_sevoflurane/pd_Han_2010_QTc.md) | QTc ← sevoflurane · delayed effect through an effect compartment | — | Han DW et al., Modeling the effect of sevoflurane on c…, Anesthesiology (2010) | [10.1097/ALN.0b013e3181f26d34](https://doi.org/10.1097/ALN.0b013e3181f26d34) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Kang_2021_TV](drugs/drug_sevoflurane/pd_Kang_2021_TV.md) | tidal volume ← sevoflurane · direct sigmoid Emax (Hill) effect | — | Kang P et al., A pharmacodynamic model of tidal volume…, Journal of pharmacokinetics… (2021) | [10.1007/s10928-020-09729-6](https://doi.org/10.1007/s10928-020-09729-6) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Kreuer_2009_BIS](drugs/drug_sevoflurane/pd_Kreuer_2009_BIS.md) | Bispectral index ← sevoflurane · direct sigmoid Emax (Hill) effect | — | Kreuer S et al., Comparative pharmacodynamic modeling of…, Journal of clinical monitor… (2009) | [10.1007/s10877-009-9196-6](https://doi.org/10.1007/s10877-009-9196-6) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Kreuer_2009_Narcotrend](drugs/drug_sevoflurane/pd_Kreuer_2009_Narcotrend.md) | Narcotrend index ← sevoflurane · direct sigmoid Emax (Hill) effect | — | Kreuer S et al., Comparative pharmacodynamic modeling of…, Journal of clinical monitor… (2009) | [10.1007/s10877-009-9196-6](https://doi.org/10.1007/s10877-009-9196-6) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=sevoflurane).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | lung | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| distribution | blood | `ALB` binder | DrugBank actor |
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `CYP2A6` substrate, `CYP2B6` substrate, `CYP2E1` substrate, `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | lung | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: ATP2C1 (inhibitor), CCDC51 (activator), GABRA1 (target), GLRA1 (target), GRIA1 (target), MT-ND1 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 07:06 | 3:25 | 2/0/0 | 2/4/0 | 0/0/0 | 35,270/56,859 | einfracz / qwen3.8-27b | 15 | 3/3 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 178 matched, 20 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Morse_2024_PAGE.pdf` | James D Morse et al., Sevoflurane Pharmacokinetics and Pharma…, PAGE (2024) | popPK | 10 |  |  | The paper reports a population PK model for sevoflurane in humans with explicit numeric values for clearance, volumes, and intercompartmental clearances. |

<sub>queue written 2026-12-07 07:03 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aantaa_2001 | irrelevant | 1 | 0 | The study reports effect concentration (EC50/EC95) values for airway management rather than pharmacokinetic disposition parameters (clearance, volume, etc.). |
| popPK | Braathen_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for propofol, while sevoflurane was only used for maintenance of anesthesia. |
| popPK | Cattai_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of fentanyl in dogs, using sevoflurane only as a co-administered anesthetic agent. |
| popPK | Cortínez_2018 | relevant | 10 | 3 | The paper describes a population PK model for sevoflurane in humans, but specific quantitative disposition parameters (like CL or V values) are not explicitly listed in the provided abstract, only derived metrics like half-time and EC50. |
| popPK | Dholakia_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for midazolam, not sevoflurane, which is only used as an anesthetic agent. |
| popPK | Fedorov_2023 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of mitochondrial respiration inhibition, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Fuentes_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of propofol and its interaction with remifentanil, with sevoflurane mentioned only as an induction agent. |
| popPK | Gao_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for remimazolam and its metabolite CNS7054, not for sevoflurane (which was only used for anesthesia maintenance). |
| popPK | Goel_2019 | irrelevant | 0 | 0 | The study reports an EC50 (a pharmacodynamic endpoint) for movement response to cannulation, not quantitative pharmacokinetic parameters like clearance or volume of distribution. |
| popPK | Han_2010 | irrelevant | 2 | 0 | The study is a pharmacodynamic analysis of QTc prolongation, not a pharmacokinetic study reporting clearance, volume, or half-life for sevoflurane. |
| popPK | Kang_2021 | irrelevant | 2 | 1 | The study reports pharmacodynamic (PD) parameters (Emax model, ke0) for tidal volume, not quantitative pharmacokinetic (PK) disposition parameters (CL, V) for sevoflurane. |
| popPK | Kaullen_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the investigational neuromuscular blocking agent CW002, with sevoflurane serving only as the anesthetic agent used during data collection, not as the subject drug. |
| popPK | Kleijn_2011 | irrelevant | 1 | 0 | The study models the pharmacokinetics of rocuronium and sugammadex, where sevoflurane serves only as a dichotomous covariate affecting the pharmacodynamic effect (neuromuscular blockade) rather than being the subject of PK parameter estimation. |
| popPK | Kreuer_2007 | irrelevant | 2 | 0 | The text is a review discussing pharmacokinetic modeling concepts and effect-site kinetics ($k_{e0}$) rather than reporting quantitative disposition parameters (CL, V, Q) for sevoflurane. |
| popPK | Kreuer_2009 | irrelevant | 3 | 2 | The study focuses on pharmacodynamic modeling (effect compartment rate constant ke0) rather than reporting quantitative pharmacokinetic disposition parameters like clearance, volume, or intercompartmental clearance for sevoflurane. |
| popPK | Muta_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for propofol, not sevoflurane, which is used only as an anesthetic agent in the study. |
| popPK | Peyton_2020 | irrelevant | 1 | 0 | The study measures ventilation-perfusion heterogeneity (dead space fraction) rather than standard pharmacokinetic disposition parameters like clearance or volume of distribution. |
| popPK | Ravichandran_2024 | irrelevant | 0 | 0 | This is a dose-finding study for intraocular pressure measurement in glaucoma, not a pharmacokinetic study reporting clearance, volume, or compartmental parameters for sevoflurane. |
| popPK | Schumacher_2009 | irrelevant | 0 | 0 | The study analyzes the pharmacodynamic interaction (EEG suppression and tolerance to stimulation) of propofol and sevoflurane, not the population-pharmacokinetic disposition parameters (CL, V) of sevoflurane. |
| popPK | Williams_2020 | irrelevant | 2 | 1 | This is a theoretical mathematical model of inhalation kinetics using standard solubility coefficients, not an experimental study reporting measured pharmacokinetic parameters like clearance or volume for sevoflurane. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsevoflurane%5D&amp;body=Drug%3A%20sevoflurane%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sevoflurane%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 07:04 UTC</sub>
