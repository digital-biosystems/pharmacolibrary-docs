<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;V09G&quot;,&quot;href&quot;:&quot;atc/V09G.md&quot;},{&quot;label&quot;:&quot;technetium (99mTc) sestamibi&quot;}]"></div>

# technetium (99mTc) sestamibi

- **generic name:** technetium (99mTc) sestamibi
- **ATC codes:** `V09GA01`
- **DrugBank:** [DB09161](https://go.drugbank.com/drugs/DB09161) · **PubChem:** none
- **groups:** approved, investigational

## About

Technetium (99mTc) sestamibi is a diagnostic radiopharmaceutical used primarily for nuclear medicine imaging of the heart, as well as in the work-up of hyperparathyroidism and breast cancer. It is given intravenously as an injection, typically from a kit prepared for solution. The drug is widely used in clinical practice for these imaging applications.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q2917126](https://www.wikidata.org/wiki/Q2917126), [Wikipedia](https://en.wikipedia.org/wiki/Technetium_(99mTc)_sestamibi?oldid=1358360755) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Fukushima_2011_reference](drugs/drug_technetium_99mtc_sestamibi/Technetium99mtcSestamibi_Fukushima2011_reference.md) | — | 1-compartment (no model) | 0 | Fukushima K et al., Accelerated BMIPP uptake immediately af…, Annals of nuclear medicine (2011) | [10.1007/s12149-011-0510-2](https://doi.org/10.1007/s12149-011-0510-2) |
| <span class="pk-rf" hidden data-species="mouse" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Guerraty_2021_reference](drugs/drug_technetium_99mtc_sestamibi/Technetium99mtcSestamibi_Guerraty2021_reference.md) | — | 1-compartment (no model) | 0 | Guerraty MA et al., Development and feasibility of quantita…, Journal of nuclear cardiolo… (2021) | [10.1007/s12350-020-02082-8](https://doi.org/10.1007/s12350-020-02082-8) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Hsu_2017_reference](drugs/drug_technetium_99mtc_sestamibi/Technetium99mtcSestamibi_Hsu2017_reference.md) | — | 1-compartment (no model) | 0 | Hsu B et al., SPECT myocardial blood flow quantitatio…, European journal of nuclear… (2017) | [10.1007/s00259-016-3491-5](https://doi.org/10.1007/s00259-016-3491-5) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Klein_2014_reference](drugs/drug_technetium_99mtc_sestamibi/Technetium99mtcSestamibi_Klein2014_reference.md) | — | 1-compartment (no model) | 0 | Klein R et al., Feasibility and operator variability of…, Journal of nuclear cardiolo… (2014) | [10.1007/s12350-014-9971-8](https://doi.org/10.1007/s12350-014-9971-8) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=technetium_99mtc_sestamibi).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` substrate, `ABCC1` substrate | DrugBank actor |
| distribution | lung | `ABCC1` substrate | DrugBank actor |
| distribution | placenta | `ABCB1` substrate | DrugBank actor |
| distribution | testis | `ABCB1` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` substrate | DrugBank actor |
| excretion | liver | `ABCB1` substrate | DrugBank actor |
| excretion | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 07:32 | 0:03 | 0/4/0 | 0/0/0 | 0/0/0 | 4,872/175 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 24 matched, 24 returned
- **screened:** 4  ·  **relevant:** 3
- **records:** 4  ·  extracted 0  ·  needs review 0  ·  rejected 4  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Beller_1991.pdf` | Beller GA et al., Physiological basis of myocardial perfu…, Seminars in nuclear medicine (1991) | pd | 5 | [10.1016/s0001-2998(05)80038-8](https://doi.org/10.1016/s0001-2998(05)80038-8) | [1835136](https://www.ncbi.nlm.nih.gov/pubmed/1835136) | metadata signals extractable PD data (Emax) |
| `McGoron_1997.pdf` | McGoron AJ et al., Extraction and retention of technetium-…, European journal of nuclear… (1997) | pd | 4 | [10.1007/s002590050177](https://doi.org/10.1007/s002590050177) | [9391182](https://www.ncbi.nlm.nih.gov/pubmed/9391182) | metadata signals extractable PD data (Emax) |
| `Michael_2006.pdf` | Michael M et al., Relationship of hepatic functional imag…, Journal of clinical oncolog… (2006) | pgx | 8 | [10.1200/JCO.2005.04.8496](https://doi.org/10.1200/JCO.2005.04.8496) | [16896007](https://www.ncbi.nlm.nih.gov/pubmed/16896007) | metadata signals extractable PGX data (ABCB1, PK/PD-context) |
| `Harpstrite_2014.pdf` | Harpstrite SE et al., Interrogation of multidrug resistance (…, Nuclear medicine communicat… (2014) | pgx | 5 | [10.1097/MNM.0000000000000158](https://doi.org/10.1097/MNM.0000000000000158) | [25036383](https://www.ncbi.nlm.nih.gov/pubmed/25036383) | metadata signals extractable PGX data (ABCB1) |
| `MacKay_2012.pdf` | MacKay CS et al., Evaluation of the biliary and brain dis…, American journal of veterin… (2012) | pgx | 5 | [10.2460/ajvr.73.6.814](https://doi.org/10.2460/ajvr.73.6.814) | [22620695](https://www.ncbi.nlm.nih.gov/pubmed/22620695) | metadata signals extractable PGX data (ABCB1) |

<sub>queue written 2026-11-24 07:32 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bae_1997 | irrelevant | 2 | 0 | The paper describes a theoretical compartmental model of tracer pharmacokinetics in an in-vitro/mechanistic context without reporting specific quantitative disposition parameters (CL, V, etc.) for a human or animal subject. |
| PGx | Bae_1997 | not_relevant | 0 | 0 | The paper discusses pharmacokinetic modeling of P-glycoprotein transport but does not report specific effects of gene variants (e.g., MDR1 polymorphisms) on PK/PD parameters. |
| popPK | Beller_1991 | irrelevant | 0 | 0 | The paper is a review discussing the physiological basis of uptake for perfusion imaging agents and does not report quantitative population pharmacokinetic parameters such as clearance, volume of distribution, or rate constants. |
| PGx | Beller_1991 | not_relevant | 0 | 0 | The paper describes the physiological mechanism of myocardial uptake and pharmacokinetics of technetium-99m sestamibi but does not report any pharmacogenomic effects (gene variants) on these parameters. |
| popPK | Chen_2000 | irrelevant | 0 | 0 | The study focuses on the in-vitro transport mechanisms of (99m)Tc-Tetrofosmin and (99m)Tc-Sestamibi in cell lines and mice, without reporting quantitative population pharmacokinetic parameters (CL, V, etc.) for (99m)Tc-Sestamibi. |
| PGx | Chen_2000 | not_relevant | 0 | 0 | The paper investigates the pharmacokinetics of technetium-99m tetrofosmin, not technetium-99m sestamibi, as the primary subject, although it uses sestamibi as a comparator. |
| PGx | Fukushima_2011 | not_relevant | 0 | 0 | The paper investigates the effect of ischemia/reperfusion on tracer kinetics, not the effect of genetic variants (pharmacogenomics) on PK/PD parameters. |
| PGx | Guerraty_2021 | not_relevant | 0 | 0 | The study focuses on the development of a micro-SPECT imaging method in mice and does not investigate any pharmacogenomic variants or their effects on the pharmacokinetics or pharmacodynamics of technetium-99m sestamibi. |
| popPK | Harpstrite_2014 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of P-glycoprotein expression and drug transport in cell lines, not a pharmacokinetic study reporting quantitative disposition parameters for the drug itself. |
| popPK | Hsu_2017 | irrelevant | 0 | 0 | The paper is a comparative diagnostic imaging study evaluating myocardial blood flow accuracy of SPECT vs PET, not a pharmacokinetic study reporting systemic disposition parameters like CL, V, or compartmental PK models. |
| PGx | Hsu_2017 | not_relevant | 0 | 0 | The paper evaluates the accuracy of SPECT vs PET myocardial blood flow quantitation and does not report any pharmacogenomic effects. |
| popPK | Iida_1998 | irrelevant | 0 | 0 | The study focuses on thallium-201 as the subject drug for myocardial blood flow quantification, with technetium-99m sestamibi only mentioned as a comparator in the introduction. |
| PGx | Iida_1998 | not_relevant | 0 | 0 | The paper focuses on quantitative assessment of myocardial blood flow using thallium-201, not on the pharmacokinetic or pharmacodynamic effects of technetium-99mtc_sestamibi, and does not discuss pharmacogenomic factors. |
| popPK | Iida_2008 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of 201Tl, and 99mTc-sestamibi is mentioned only as a comparator agent in the introduction. |
| PGx | Iida_2008 | not_relevant | 0 | 0 | The paper investigates pharmacokinetic modeling of Thallium-201 in canines and does not involve Technetium-99m sestamibi or pharmacogenomics. |
| popPK | Joseph_2003 | irrelevant | 2 | 2 | The study focuses on mechanism of action (P-glycoprotein substrates) and qualitative retention rates in animals rather than reporting quantitative population pharmacokinetic parameters (CL, V, ka) for the drug. |
| popPK | Kelly_2012 | irrelevant | 0 | 0 | Technetium-99mTc-sestamibi is used as a diagnostic imaging agent to assess P-glycoprotein inhibition, not as the subject of a pharmacokinetic parameter extraction. |
| PGx | Kelly_2012 | not_relevant | 0 | 0 | The study evaluates the effect of a pharmacological inhibitor (CBT-1) on technetium-99m sestamibi uptake, not the effect of a genetic variant/genotype on the drug's PK or PD. |
| PGx | Klein_2014 | not_relevant | 0 | 0 | The paper evaluates operator variability and feasibility of imaging techniques, not pharmacogenomic effects on PK/PD parameters. |
| popPK | MacKay_2012 | irrelevant | 0 | 0 | The study uses technetium Tc 99m sestamibi as a diagnostic probe to measure P-glycoprotein function in dogs, rather than reporting quantitative pharmacokinetic disposition parameters (CL, V, ka) for the drug itself. |
| PGx | MacKay_2012 | not_relevant | 0 | 0 | The study uses ABCB1 wildtype dogs to test a drug-drug interaction with spinosad, not a genetic variant effect. |
| popPK | McGoron_1997 | irrelevant | 3 | 2 | This is an in-vitro isolated perfused heart study measuring single-pass extraction and retention rather than systemic population pharmacokinetic parameters like clearance or volume of distribution. |
| PGx | McGoron_1997 | not_relevant | 0 | 0 | The study investigates the effect of coronary perfusate pH (physiological condition) on tracer extraction in rat hearts, not the effect of a gene variant or genotype. |
| popPK | Mealey_2008 | irrelevant | 2 | 0 | The study focuses on P-glycoprotein transporter effects in a canine model using loperamide and technetium-99mtc_sestamibi as probes, without reporting quantitative PK parameters like clearance or volume for the subject drug. |
| popPK | Michael_2006 | irrelevant | 0 | 0 | The study uses 99mTc-sestamibi as a diagnostic probe to correlate with the pharmacokinetics of irinotecan, not to model the disposition parameters of 99mTc-sestamibi itself. |
| PGx | Michael_2006 | not_relevant | 0 | 0 | The paper investigates the pharmacokinetics of irinotecan and the effect of ABCB1 genotypes on the excretion of the imaging agent 99mTc-sestamibi, but does not report pharmacogenomic effects on the PK or PD parameters of technetium_99mtc_sestamibi itself. |
| PGx | Nayar_2022 | not_relevant | 0 | 0 | The paper discusses technetium-99m sestamibi imaging in Takotsubo syndrome but reports no gene variant, genotype, or phenotype effects on its pharmacokinetic or pharmacodynamic parameters. |
| popPK | Rao_1998 | irrelevant | 0 | 0 | The study focuses on the mechanism of P-glycoprotein inhibition by a Tc complex, using sestamibi only as a substrate probe rather than characterizing its pharmacokinetic parameters. |
| PGx | Rao_1998 | not_relevant | 0 | 0 | The paper describes the inhibition of P-glycoprotein transport activity by a new Tc complex, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of technetium_99mtc_sestamibi. |
| popPK | Rivero-García_2023 | irrelevant | 0 | 0 | The paper is a clinical case report regarding a genetic disorder (VDDR-1A) where technetium-99m sestamibi was used only as a diagnostic imaging agent, with no pharmacokinetic parameters reported. |
| PGx | Rivero-García_2023 | not_relevant | 0 | 0 | The paper describes a genetic disorder affecting vitamin D metabolism and misdiagnosis of hyperparathyroidism, but does not report pharmacogenomic effects on the PK/PD of technetium_99mtc_sestamibi. |
| popPK | Wells_2014 | irrelevant | 2 | 0 | The study uses technetium_99mtc_sestamibi as a diagnostic tracer to measure myocardial blood flow and reports flow metrics (MBF, MFR) rather than disposition pharmacokinetic parameters (CL, V, Ka) for the drug itself. |
| PGx | Wells_2014 | not_relevant | 0 | 0 | The paper investigates SPECT imaging techniques in a porcine model and contains no human pharmacogenomic data or gene variant analysis. |
| popPK | Xi_2021 | irrelevant | 2 | 3 | The paper focuses on the pharmacokinetics of 99mTc-3SPboroxime, using 99mTc-Sestamibi only as a comparator, and while K1/K2 values for Sestamibi are mentioned, they are not the primary subject and may not be fully detailed for the specific drug of interest in this context. |
| PGx | Xi_2021 | not_relevant | 0 | 0 | The study evaluates the pharmacokinetics of a new radiotracer (99mTc-3SPboroxime) compared to others in swine models and does not report any gene variants or pharmacogenomic effects on 99mTc-sestamibi. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | The paper focuses on SPECT imaging diagnostics for coronary artery disease and does not report pharmacokinetic parameters for technetium-99m Tc-sestamibi. |
| PGx | Zhang_2023 | not_relevant | 0 | 0 | The paper focuses on the diagnostic performance of CZT SPECT for detecting coronary artery disease using blood flow quantitation and does not investigate any genetic effects on the pharmacokinetics or pharmacodynamics of a specific drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btechnetium_99mtc_sestamibi%5D&amp;body=Drug%3A%20technetium_99mtc_sestamibi%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_technetium_99mtc_sestamibi%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-24 07:31 UTC</sub>
