<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C10A&quot;,&quot;href&quot;:&quot;atc/C10A.md&quot;},{&quot;label&quot;:&quot;pravastatin&quot;}]"></div>

# pravastatin

- **generic name:** pravastatin
- **ATC codes:** `C10AA03`, `C10BA03`, `C10BA11`, `C10BX02`
- **DrugBank:** [DB00175](https://go.drugbank.com/drugs/DB00175) · **PubChem:** [CID 54687](https://pubchem.ncbi.nlm.nih.gov/compound/54687)
- **molar mass:** 424.5277 g/mol (C23H36O7) — DrugBank
- **groups:** approved, investigational

## About

Pravastatin is a statin used to treat high cholesterol and prevent cardiovascular disease. It is given as a tablet or capsule by mouth. It is available as a generic medication and is listed as an essential medicine.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q1240093](https://www.wikidata.org/wiki/Q1240093), [Wikipedia](https://en.wikipedia.org/wiki/Pravastatin?oldid=1369273013) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| pravastatin | parent | 424.528 | C23H36O7 | DrugBank | [54687](https://pubchem.ncbi.nlm.nih.gov/compound/54687) | Asaumi_2019, Ide_2009, Mao_2018 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_rif, is_liver1_rif, int_liver1…</sub> | [Asaumi_2019_nlmixr2lib_rifampicin_pbpk](drugs/drug_pravastatin/Pravastatin_Asaumi2019_nlmixr2lib_rifampicin_pbpk.md) | — | nonlinear / manual (no model) | 0 | Asaumi (2019) | — |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, transit2, transit3, transit4…</sub> | [Ide_2009_nlmixr2lib](drugs/drug_pravastatin/Pravastatin_Ide2009_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Ide T et al., Quantitative population pharmacokinetic…, Journal of clinical pharmac… (2009) | [10.1177/0091270009341960](https://doi.org/10.1177/0091270009341960) |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states pravastatin, hep_pravastatin</sub> | [Mao_2018_nlmixr2lib_invitro_him](drugs/drug_pravastatin/Pravastatin_Mao2018_nlmixr2lib_invitro_him.md) | — | nonlinear / manual (no model) | 0 | Mao (2018) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states pravastatin, hep_pravastatin</sub> | [↳ nlmixr2lib_invitro_plasma](drugs/drug_pravastatin/Pravastatin_Mao2018_nlmixr2lib_invitro_plasma.md) | — | nonlinear / manual (no model) | 0 |  |  |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **SLCO1B1** | `Q22` · clearance | transport | [Krauß_2012_PAGE](drugs/drug_pravastatin/pgx_Krau_2012_PAGE_SLCO1B1_Q22.md) | M. Krauß et al., Physiological modeling of inter-individ…, PAGE (2012) | — |
| <span class="pk-badge pk-badge--red" title="not accepted.">rejected</span> | **OATP1B1** | `Q32` · Cmax (Cmax)<br>`Q88` · AUC (AUC) | transport | [Abduljalil_2023_PAGE_2](drugs/drug_pravastatin/pgx_Abduljalil_2023_PAGE_2_OATP1B1_Q32.md) | Khaled Abduljalil et al., Impact of OATP1B1 Polymorphism on Prava…, PAGE (2023) | — |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=pravastatin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| absorption | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| absorption | small intestine | `ABCB1` substrate, `ABCC2` substrate, `ABCG2` substrate, `SLCO1A2` substrate, `SLCO2B1` substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` substrate, `ABCG2` substrate, `SLCO1A2` substrate | DrugBank actor |
| distribution | mammary gland | `ABCG2` substrate | DrugBank actor |
| distribution | placenta | `ABCB1` substrate | DrugBank actor |
| distribution | testis | `ABCB1` substrate, `ABCG2` substrate | DrugBank actor |
| metabolism | kidney | `SLC22A7` substrate | DrugBank actor |
| metabolism | liver | `SLC22A7` substrate, `SLCO1B1` substrate/transport, `SLCO1B3` substrate, `SLCO2B1` substrate | DrugBank actor |
| metabolism | stomach | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` substrate, `ABCC2` substrate, `SLC22A6` inhibitor, `SLC22A8` inhibitor/substrate | DrugBank actor |
| excretion | liver | `ABCB1` substrate, `ABCB11` substrate, `ABCC2` substrate, `ABCG2` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: HDAC2 (inhibitor), HMGCR (inhibitor), OATP1B1 (transport), SLC16A1 (substrate), SLC22A11 (substrate).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 01:33 | 0:01 | 4/0/0 | 0/0/0 | 0/1/1 | 1,959/149 | einfracz / qwen3.8-27b | 14 | 0/0 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 32 matched, 20 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 4  ·  extracted 0  ·  needs review 4  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Krauß_2012_PAGE.pdf` | M. Krauß et al., Physiological modeling of inter-individ…, PAGE (2012) | popPK | 5 |  |  | The paper describes a methodological approach using PBPK and MCMC on a pravastatin dataset but does not report specific numeric PK parameter values (CL, V, etc.) in the provided text, which only discusses the methodology and qualitative findings (variability sources). |

<sub>queue written 2026-12-08 01:33 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abduljalil_2023_PAGE_2 | irrelevant | 2 | 0 | The study is a PBPK modeling simulation that reports only relative fold-changes in exposure and clearance ratios rather than quantitative absolute parameter values (e.g., CL, V, ka) for pravastatin. |
| popPK | Chetty_2018_PAGE | relevant | 5 | 0 | This is a PBPK simulation study for pravastatin in humans that reports a quantitative model parameter (predicted/observed clearance ratio of 0.93), but it does not report the absolute numeric PK parameter values (e.g., specific CL or V in L/h or L/kg). |
| popPK | Kilford_2025_PAGE | irrelevant | 0 | 0 | Pravastatin is listed only as one of several probe substrates in a PBPK network model for DDI prediction, and no specific quantitative disposition parameters (CL, V, etc.) for pravastatin are reported in the text. |
| PGx | Kilford_2025_PAGE | not_relevant | 0 | 0 | The paper reports the development of PBPK models for drug-drug interactions and does not investigate the impact of gene variants or genotypes on pravastatin pharmacokinetics or pharmacodynamics. |
| popPK | Krauss_2013_ACoP | irrelevant | 2 | 0 | The paper describes a Bayesian-PBPK modeling methodology using pravastatin as a case study, but it is a methodological paper that does not report the specific quantitative PK parameter values (CL, V, ka, etc.) for pravastatin; the abstract refers to data from "10 patients" without providing the numbers, and no tables of parameter estimates are included in the evidence. |
| PGx | Krauss_2013_ACoP | not_relevant | 4 | 2 | The paper identifies a pharmacogenomic association between OATP1B1 polymorphisms and pravastatin PK subgroups, but does not provide quantitative effect sizes or fitted parameter values in the text. |
| popPK | Krauss_2013_PAGE | relevant | 3 | 0 | This is a conference poster describing a Bayesian-PBPK methodology using pravastatin as a case study, but it does not report specific quantitative PK parameter values (CL, V, etc.) in the provided text. |
| PGx | Krauss_2013_PAGE | not_relevant | 5 | 2 | The paper identifies a correlation between OATP1B1 polymorphism and PK variability for pravastatin using Bayesian-PBPK, but does not report specific fitted quantitative effect sizes or parameter values for the gene variant in the text provided. |
| popPK | Krauß_2012_PAGE | irrelevant | 5 | 1 | The paper describes a methodological approach using PBPK and MCMC on a pravastatin dataset but does not report specific numeric PK parameter values (CL, V, etc.) in the provided text, which only discusses the methodology and qualitative findings (variability sources). |
| popPK | Li_2014_ACoP | relevant | 9 | 2 | The paper describes a PBPK model for pravastatin (human) and compares predictions to clinical data, but specific numeric disposition parameters (CL, V, Q, etc.) are not explicitly listed in the provided evidence text, only described as estimated from un-genotyped data or shown in profiles. |
| popPK | Lutz_2016_ACoP | relevant | 8 | 3 | The paper is a PBPK study of pravastatin that reports qualitative PK trends and scaling factors, but specific numeric PK parameters (CL, V, ka) are not explicitly listed in the text evidence provided. |
| popPK | PrietoGarcia_2023_PAGE | relevant | 7 | 1 | The paper presents a PBPK model for pravastatin in humans, but specific quantitative PK parameter values (like CL or V) are not explicitly listed in the provided abstract text, though they are inherent to the developed model. |
| PGx | PrietoGarcia_2023_PAGE | not_relevant | 3 | 1 | The paper presents a PBPK-QSP modeling study simulating the effects of transporter changes (DDI/DGI scenarios) rather than reporting observed pharmacogenomic data from a specific gene variant study on pravastatin PK/PD. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpravastatin%5D&amp;body=Drug%3A%20pravastatin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pravastatin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
