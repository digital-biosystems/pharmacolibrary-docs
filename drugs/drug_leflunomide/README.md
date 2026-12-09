<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;leflunomide&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Leflunomide_Grabnar2009_reference&quot;,&quot;label&quot;:&quot;Grabnar_2009_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_leflunomide/Leflunomide_Grabnar2009_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# leflunomide

- **generic name:** leflunomide
- **ATC codes:** `L04AA13`, `L04AK01`
- **DrugBank:** [DB01097](https://go.drugbank.com/drugs/DB01097) · **PubChem:** [CID 3899](https://pubchem.ncbi.nlm.nih.gov/compound/3899)
- **molar mass:** 270.2073 g/mol (C12H9F3N2O2) — DrugBank
- **groups:** approved, investigational

## About

Leflunomide is an immunosuppressive disease-modifying antirheumatic drug used to treat rheumatoid arthritis and psoriatic arthritis. It is given orally in tablet or capsule form and has good absorption from the gut. It is authorised in the European Union for the treatment of arthritis.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q248550](https://www.wikidata.org/wiki/Q248550), [Wikipedia](https://en.wikipedia.org/wiki/Leflunomide?oldid=1384025158) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| leflunomide | parent | 270.207 | C12H9F3N2O2 | DrugBank | [3899](https://pubchem.ncbi.nlm.nih.gov/compound/3899) | Grabnar_2009_PAGE, Hopkins_2015, Hopkins_2016, Li_2002, Shin_2022_PAGE |
| tereflunomide | metabolite | — (mass units only) | — | — | — | — |
| teriflunomide (A771726, A77 1726) | metabolite | 270.21 | C12H9F3N2O2 | PubChem | [54684141](https://pubchem.ncbi.nlm.nih.gov/compound/54684141) | Grabnar_2009_PAGE, Hopkins_2015, Shin_2022_PAGE |

## Start here

> **Grabnar_2009_PAGE_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> patients with rheumatoid arthritis. [Run it in the simulator](drugs/drug_leflunomide/Leflunomide_Grabnar2009_reference.md?tab=Simulation) · [record](drugs/drug_leflunomide/Leflunomide_Grabnar2009_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="96" viewBox="0 0 560 96" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="74" stroke="#ddd"/><text x="190.0" y="88" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="74" stroke="#ddd"/><text x="540.0" y="88" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Hopkins_2015 · V ·/kg</text><circle cx="190.0" cy="30.0" r="4" fill="#ef6c00"><title>Hopkins_2015 · V ·/kg: 1 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Shin_2022_PAGE · V1</text><circle cx="482.0" cy="46.0" r="4" fill="#ef6c00"><title>Shin_2022_PAGE · V1: 6.83 L</title></circle><text x="184" y="66.0" font-size="11" text-anchor="end">Hopkins_2015 · V1 ·/kg</text><circle cx="496.3" cy="62.0" r="4" fill="#ef6c00"><title>Hopkins_2015 · V1 ·/kg: 7.5 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. ·/kg: given per kg in the paper, shown for a 70 kg adult. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> | [Grabnar_2009_PAGE_reference](drugs/drug_leflunomide/Leflunomide_Grabnar2009_reference.md) | ▶ model + simulator | 1-compartment, oral | 3 | I. Grabnar et al., Population Pharmacokinetics of the Acti…, PAGE (2009) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C6_cl_magnitude failed (ratio None)</sub> | [Hopkins_2015_base](drugs/drug_leflunomide/Leflunomide_Hopkins2015_base.md) | — | parent + metabolite (no model) | 5 | Hopkins AM et al., Semiphysiologically Based Pharmacokinet…, CPT: pharmacometrics & syst… (2015) | [10.1002/psp4.46](https://doi.org/10.1002/psp4.46) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C6_cl_magnitude failed (ratio None)</sub> | [↳ full](drugs/drug_leflunomide/Leflunomide_Hopkins2015_full.md) | — | parent + metabolite (no model) | 4 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q305 — no SI value to build from</sub> | [↳ initial_literature_estimate](drugs/drug_leflunomide/Leflunomide_Hopkins2015_initial_literature_estimate.md) | — | parent + metabolite (no model) | 13 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states cumhaz, cumhaz_cens</sub> | [Hopkins_2016_nlmixr2lib](drugs/drug_leflunomide/Leflunomide_Hopkins2016_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Hopkins AM et al., Genetic polymorphism of CYP1A2 but not…, British journal of clinical… (2016) | [10.1111/bcp.12760](https://doi.org/10.1111/bcp.12760) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: model_quarantined: core parameter(s) left to base-class default: Cl</sub> | [Shin_2022_PAGE_reference](drugs/drug_leflunomide/Leflunomide_Shin2022_reference.md) | held back | 2-compartment, oral | 7 | Yesong Shin et al., Population pharmacokinetic modelling fo…, PAGE (2022) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Bohanec_2009_reference](drugs/drug_leflunomide/Leflunomide_Bohanec2009_reference.md) | — | 1-compartment (no model) | 0 | Bohanec Grabar P et al., Investigation of the influence of CYP1A…, Drug metabolism and disposi… (2009) | [10.1124/dmd.109.027482](https://doi.org/10.1124/dmd.109.027482) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Chan_2005_reference](drugs/drug_leflunomide/Leflunomide_Chan2005_reference.md) | — | 1-compartment (no model) | 0 | Chan V et al., Population pharmacokinetics and associa…, British journal of clinical… (2005) | [10.1111/j.1365-2125.2005.02415.x](https://doi.org/10.1111/j.1365-2125.2005.02415.x) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Li_2002_reference](drugs/drug_leflunomide/Leflunomide_Li2002_reference.md) | — | 1-compartment (no model) | 5 | Li J et al., Pharmacokinetics of leflunomide in Chin…, Acta pharmacologica Sinica (2002) | — |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Shi_2005_reference](drugs/drug_leflunomide/Leflunomide_Shi2005_reference.md) | — | 1-compartment (no model) | 0 | Shi J et al., Population pharmacokinetics of the acti…, Journal of pharmacokinetics… (2005) | [10.1007/s10928-005-0049-8](https://doi.org/10.1007/s10928-005-0049-8) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Weber_1999_PAGE_clinical_success](drugs/drug_leflunomide/pd_Weber_1999_PAGE_clinical_success.md) | clinical success ← A77 1726 (M1) · delayed effect through an effect compartment | — | Willi Weber et al., Application of Dose Response Modeling t…, PAGE (1999) | — |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2C19** | `Q27` · CL/F | metabolism | [Grabnar_2009_PAGE](drugs/drug_leflunomide/pgx_Grabnar_2009_PAGE_CYP2C19_Q27.md) | I. Grabnar et al., Population Pharmacokinetics of the Acti…, PAGE (2009) | — |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=leflunomide).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCG2` substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCG2` substrate | DrugBank actor |
| distribution | mammary gland | `ABCG2` substrate | DrugBank actor |
| distribution | testis | `ABCG2` substrate | DrugBank actor |
| metabolism | liver | `CYP1A2` substrate, `CYP2C19` metabolism, `CYP2C9` inhibitor/substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | liver | `ABCG2` substrate | DrugBank actor |
| excretion | mammary gland | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: AHR (target), DHODH (inhibitor), PTK2B (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 09:51 | 0:00 | 6/4/0 | 1/0/0 | 0/0/1 | 1,084/108 | einfracz / qwen3.8-27b | 5 | 0/5 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 14 matched, 14 returned
- **screened:** 8  ·  **relevant:** 8
- **records:** 10  ·  extracted 1  ·  needs review 5  ·  rejected 4  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Weber_1996_PAGE.pdf` | Willi Weber et al., Leflunomide Populationpharmacokinetics…, PAGE (1996) | popPK | 9 |  |  | The study reports a population PK model for leflunomide's active metabolite (M1) using NONMEM, but specific numeric parameter estimates (CL, V, Q, ka) are described qualitatively (e.g., "10 times higher", "50% removed") or referred to as modeled results without a provided table of values in the abstract. |

<sub>queue written 2026-12-08 09:51 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Hopkins_2016 | irrelevant | 0 | 0 | The study focuses on a time-to-event model for drug cessation and pharmacogenetics, rather than reporting quantitative population pharmacokinetic parameters (CL, V, etc.) for leflunomide or teriflunomide. |
| popPK | Kaur_2021 | irrelevant | 0 | 0 | The paper is a narrative review of the antiviral efficacy of leflunomide in COVID-19 and does not report population pharmacokinetic parameters (CL, V, etc.). |
| popPK | Lang_2023 | irrelevant | 0 | 0 | The paper is an in vitro antiviral efficacy study of teriflunomide and leflunomide against SARS-CoV-2, reporting only EC50/CC50 values, with no pharmacokinetic parameters (CL, V, t1/2, etc.) for leflunomide. |
| popPK | Shin_2023 | relevant | 9 | 1 | The paper is a population PK study of leflunomide's active metabolite (A771726) in humans, but the specific numeric parameter estimates (CL, V, etc.) are not explicitly listed in the provided evidence text, only the model structure and qualitative results. |
| popPK | Thanigaimani_2022 | irrelevant | 0 | 0 | The paper examines the association of immunosuppressant drug use (including leflunomide) with abdominal aortic aneurysm growth and does not report any pharmacokinetic parameters for leflunomide. |
| popPK | Weber_1996_PAGE | relevant | 9 | 4 | The study reports a population PK model for leflunomide's active metabolite (M1) using NONMEM, but specific numeric parameter estimates (CL, V, Q, ka) are described qualitatively (e.g., "10 times higher", "50% removed") or referred to as modeled results without a provided table of values in the abstract. |
| popPK | Weber_1999_PAGE | relevant | 8 | 0 | The paper describes a population PK/PD model for leflunomide's active metabolite (A77 1726) in humans, but the specific quantitative PK parameters (CL, V, etc.) are not listed in the provided text, only PD parameters (EC50) and simulation results. |
| popPK | Weber_2004_PAGE | irrelevant | 6 | 1 | The paper describes a population PK model for leflunomide/tereflunomide but reports only qualitative results and concentration thresholds for efficacy, lacking specific numeric PK parameter values (CL, V, etc.). |
| popPK | Wiese_2021 | irrelevant | 2 | 0 | The study is a pharmacogenomic/pharmacodynamic analysis of therapeutic response and teriflunomide concentration thresholds, not a pharmacokinetic study reporting disposition parameters like CL, V, or t1/2. |
| popPK | Xiong_2020 | irrelevant | 0 | 0 | The study focuses on novel DHODH inhibitors (S312 and S416) and their antiviral properties, using leflunomide only as a comparator or reference compound without reporting its specific pharmacokinetic parameters. |
| popPK | Yao_2019 | relevant | 9 | 2 | The study performs a population PK analysis of leflunomide (specifically for its metabolite teriflunomide) in humans, but the specific numeric parameter values are likely contained in the full text or tables not provided in the abstract evidence. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bleflunomide%5D&amp;body=Drug%3A%20leflunomide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_leflunomide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 04:25 UTC</sub>
