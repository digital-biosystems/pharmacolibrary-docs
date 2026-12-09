<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01C&quot;,&quot;href&quot;:&quot;atc/L01C.md&quot;},{&quot;label&quot;:&quot;vincristine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Vincristine_Centanni2024_reference&quot;,&quot;label&quot;:&quot;Centanni_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_vincristine/Vincristine_Centanni2024_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# vincristine

- **generic name:** vincristine
- **ATC codes:** `L01CA02`
- **DrugBank:** [DB00541](https://go.drugbank.com/drugs/DB00541) · **PubChem:** [CID 5978](https://pubchem.ncbi.nlm.nih.gov/compound/5978)
- **molar mass:** 824.972 g/mol (C46H56N4O10) — DrugBank
- **groups:** approved, investigational

## About

Vincristine is a plant-derived chemotherapy agent used to treat various cancers, including leukemia and lymphoma. It is administered by intravenous injection.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q408977](https://www.wikidata.org/wiki/Q408977), [Wikipedia](https://en.wikipedia.org/wiki/Vincristine?oldid=1379904220) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| vincristine | parent | 824.972 | C46H56N4O10 | DrugBank | [5978](https://pubchem.ncbi.nlm.nih.gov/compound/5978) | Centanni_2024, Centanni_2026, Moore_2011, Nijstad_2022, Owellen_1977, van_2022, vandeVelde_2020 |
| vindesine and vincristine | metabolite | 753.941 | C43H55N5O7 | PubChem | [40839](https://pubchem.ncbi.nlm.nih.gov/compound/40839) | Owellen_1977 |

## Start here

> **Centanni_2024_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> pediatric oncology patients, n = 35. [Run it in the simulator](drugs/drug_vincristine/Vincristine_Centanni2024_reference.md?tab=Simulation) · [record](drugs/drug_vincristine/Vincristine_Centanni2024_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="96" viewBox="0 0 560 96" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="74" stroke="#ddd"/><text x="190.0" y="88" font-size="10" text-anchor="middle">1</text><line x1="365.0" y1="18" x2="365.0" y2="74" stroke="#ddd"/><text x="365.0" y="88" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="74" stroke="#ddd"/><text x="540.0" y="88" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">van_2022 · CL</text><circle cx="237.6" cy="30.0" r="4" fill="#ef6c00"><title>van_2022 · CL: 1.87 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Centanni_2024 · CL</text><circle cx="479.6" cy="46.0" r="4" fill="#ef6c00"><title>Centanni_2024 · CL: 45.2 L/h</title></circle><text x="184" y="66.0" font-size="11" text-anchor="end">Moore_2011 · CL</text><circle cx="487.4" cy="62.0" r="4" fill="#ef6c00"><title>Moore_2011 · CL: 50.03 L/h</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: modelled infusion duration or rate</sub> | [Centanni_2024_nlmixr2lib](drugs/drug_vincristine/Vincristine_Centanni2024_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Centanni M et al., Model-Informed Precision Dosing to Redu…, Clinical pharmacokinetics (2024) | [10.1007/s40262-023-01336-1](https://doi.org/10.1007/s40262-023-01336-1) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: modelled infusion duration or rate</sub> | [↳ nlmixr2lib_mipd](drugs/drug_vincristine/Vincristine_Centanni2024_nlmixr2lib_mipd.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: T3_param_coverage</sub> | [↳ reference](drugs/drug_vincristine/Vincristine_Centanni2024_reference.md) | ▶ model + simulator | 2-compartment, IV | 5 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: modelled infusion duration or rate</sub> | [Centanni_2026_nlmixr2lib](drugs/drug_vincristine/Vincristine_Centanni2026_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Centanni M et al., Extrapolating Vincristine-Induced Perip…, CPT: pharmacometrics & syst… (2026) | [10.1002/psp4.70303](https://doi.org/10.1002/psp4.70303) |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub><br><sub>blocking: C6_cl_magnitude failed (ratio None)</sub> | [Moore_2011_reference](drugs/drug_vincristine/Vincristine_Moore2011_reference.md) | — | 1-compartment (no model) | 3 | Moore AS et al., Vincristine pharmacodynamics and pharma…, Journal of paediatrics and… (2011) | [10.1111/j.1440-1754.2011.02103.x](https://doi.org/10.1111/j.1440-1754.2011.02103.x) |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states complex</sub> | [Nijstad_2022_nlmixr2lib](drugs/drug_vincristine/Vincristine_Nijstad2022_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Nijstad (2022) | — |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — no disposition parameter from this paper; review-gap-f…</sub> | [van_2022_reference](drugs/drug_vincristine/Vincristine_van2022_reference.md) | — | 1-compartment (no model) | 3 | van de Velde ME et al., Genetic Polymorphisms Associated with V…, Cancers (2022) | [10.3390/cancers14143510](https://doi.org/10.3390/cancers14143510) |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no reference value for covariates TINF</sub> | [vandeVelde_2020_nlmixr2lib](drugs/drug_vincristine/Vincristine_vandeVelde2020_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | vandeVelde (2020) | — |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Chu_2021_PAGE_reference](drugs/drug_vincristine/Vincristine_Chu2021_reference.md) | — | 1-compartment (no model) | 0 | Wan-Yu Chu et al., Elucidating the effect of platelet bind…, PAGE (2021) | — |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Igarashi_2021_reference](drugs/drug_vincristine/Vincristine_Igarashi2021_reference.md) | — | 1-compartment (no model) | 0 | Igarashi T et al., Population pharmacokinetic model develo…, Cancer chemotherapy and pha… (2021) | [10.1007/s00280-020-04220-y](https://doi.org/10.1007/s00280-020-04220-y) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Owellen_1977_reference](drugs/drug_vincristine/Vincristine_Owellen1977_reference.md) | — | 2-compartment (no model) | 6 | Owellen RJ et al., Pharmacokinetics of vindesine and vincr…, Cancer research (1977) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Olszewska-Słonina_2004_cell_viability](drugs/drug_vincristine/pd_Olszewska_S_onina_2004_cell_viability.md) | cell viability ← vincristine · direct linear effect | — | Olszewska-Słonina D et al., B16 and CLS91 mouse melanoma cells susc…, Acta poloniae pharmaceutica (2004) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Centanni_2024_VIPN](drugs/drug_vincristine/pd_Centanni_2024_VIPN.md) | vincristine-induced peripheral neuropathy ← vincristine · categorical (graded) response model | — | Centanni M et al., Model-Informed Precision Dosing to Redu…, Clinical pharmacokinetics (2024) | [10.1007/s40262-023-01336-1](https://doi.org/10.1007/s40262-023-01336-1) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Centanni_2026_VIPN](drugs/drug_vincristine/pd_Centanni_2026_VIPN.md) | vincristine-induced peripheral neuropathy ← vincristine · categorical (graded) response model | — | Centanni M et al., Extrapolating Vincristine-Induced Perip…, CPT: pharmacometrics & syst… (2026) | [10.1002/psp4.70303](https://doi.org/10.1002/psp4.70303) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.">Not simulated</span> <span class="pk-badge pk-badge--neutral" title="Adverse-reaction risk allele; no quantitative PK/PD parameter effect.">safety allele</span> | **MTNR1B** | `safety` — adverse-reaction risk (HLA / safety allele) — no parameter shift | safety_allele | [van_2022](drugs/drug_vincristine/pgx_van_2022_MTNR1B_safety.md) | van de Velde ME et al., Genetic Polymorphisms Associated with V…, Cancers (2022) | [10.3390/cancers14143510](https://doi.org/10.3390/cancers14143510) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CEP72** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | unknown | [Christofyllakis_2024](drugs/drug_vincristine/pgx_Christofyllakis_2024_CEP72_Q100.md) | Christofyllakis K et al., An inherited genetic variant of the CEP…, Annals of hematology (2024) | [10.1007/s00277-024-05973-9](https://doi.org/10.1007/s00277-024-05973-9) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">mouse</span> | **SARM1** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | target | [Yeung_2025](drugs/drug_vincristine/pgx_Yeung_2025_SARM1_Q100.md) | Yeung J et al., Vincristine-induced brain toxicity is r…, Acta neuropathologica commu… (2025) | [10.1186/s40478-025-02171-0](https://doi.org/10.1186/s40478-025-02171-0) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CEP72** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | unknown | [van_2022](drugs/drug_vincristine/pgx_van_2022_CEP72_Q100.md) | van de Velde ME et al., Genetic Polymorphisms Associated with V…, Cancers (2022) | [10.3390/cancers14143510](https://doi.org/10.3390/cancers14143510) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **ETAA1** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | unknown | [van_2022](drugs/drug_vincristine/pgx_van_2022_ETAA1_Q100.md) | van de Velde ME et al., Genetic Polymorphisms Associated with V…, Cancers (2022) | [10.3390/cancers14143510](https://doi.org/10.3390/cancers14143510) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **FGD4** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | unknown | [van_2022](drugs/drug_vincristine/pgx_van_2022_FGD4_Q100.md) | van de Velde ME et al., Genetic Polymorphisms Associated with V…, Cancers (2022) | [10.3390/cancers14143510](https://doi.org/10.3390/cancers14143510) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **FIG4** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | unknown | [van_2022](drugs/drug_vincristine/pgx_van_2022_FIG4_Q100.md) | van de Velde ME et al., Genetic Polymorphisms Associated with V…, Cancers (2022) | [10.3390/cancers14143510](https://doi.org/10.3390/cancers14143510) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **GARS** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | unknown | [van_2022](drugs/drug_vincristine/pgx_van_2022_GARS_Q100.md) | van de Velde ME et al., Genetic Polymorphisms Associated with V…, Cancers (2022) | [10.3390/cancers14143510](https://doi.org/10.3390/cancers14143510) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **NDRG1** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | unknown | [van_2022](drugs/drug_vincristine/pgx_van_2022_NDRG1_Q100.md) | van de Velde ME et al., Genetic Polymorphisms Associated with V…, Cancers (2022) | [10.3390/cancers14143510](https://doi.org/10.3390/cancers14143510) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **RAB7A** | `Q21` · AUC ratio | unknown | [van_2022](drugs/drug_vincristine/pgx_van_2022_RAB7A_Q21.md) | van de Velde ME et al., Genetic Polymorphisms Associated with V…, Cancers (2022) | [10.3390/cancers14143510](https://doi.org/10.3390/cancers14143510) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **SEPTIN9** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | unknown | [van_2022](drugs/drug_vincristine/pgx_van_2022_SEPTIN9_Q100.md) | van de Velde ME et al., Genetic Polymorphisms Associated with V…, Cancers (2022) | [10.3390/cancers14143510](https://doi.org/10.3390/cancers14143510) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **SNU13** | `Q21` · AUC ratio | unknown | [van_2022](drugs/drug_vincristine/pgx_van_2022_SNU13_Q21.md) | van de Velde ME et al., Genetic Polymorphisms Associated with V…, Cancers (2022) | [10.3390/cancers14143510](https://doi.org/10.3390/cancers14143510) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=vincristine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inducer/inhibitor/substrate, `ABCC2` inhibitor/substrate, `ABCG2` substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inducer/inhibitor/substrate, `ABCC1` inhibitor/substrate, `ABCG2` substrate | DrugBank actor |
| distribution | liver | `SLC22A3` inhibitor | DrugBank actor |
| distribution | lung | `ABCC1` inhibitor/substrate | DrugBank actor |
| distribution | mammary gland | `ABCG2` substrate | DrugBank actor |
| distribution | placenta | `ABCB1` inducer/inhibitor/substrate, `SLC22A3` inhibitor | DrugBank actor |
| distribution | skeletal muscle | `SLC22A3` inhibitor | DrugBank actor |
| distribution | testis | `ABCB1` inducer/inhibitor/substrate, `ABCG2` substrate | DrugBank actor |
| metabolism | kidney | `CYP3A5` substrate | DrugBank actor |
| metabolism | liver | `CYP3A4` substrate, `CYP3A5` substrate, `CYP3A7` substrate, `SLCO1B1` inhibitor, `SLCO1B3` inhibitor | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate, `CYP3A5` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` inducer/inhibitor/substrate, `ABCC2` inhibitor/substrate | DrugBank actor |
| excretion | liver | `ABCB1` inducer/inhibitor/substrate, `ABCB11` substrate, `ABCC2` inhibitor/substrate, `ABCC3` inhibitor, `ABCG2` substrate | DrugBank actor |
| excretion | small intestine | `ABCC3` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: ABCC10 (inhibitor), ABCC10 (substrate), CEP72 (unknown), ETAA1 (unknown), FGD4 (unknown), FIG4 (unknown), GARS (unknown), MTNR1B (safety_allele), NDRG1 (unknown), RAB7A (unknown), RALBP1 (substrate), SARM1 (target), SEPTIN9 (unknown), SNU13 (unknown), TUBA4A (inhibitor), TUBB (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 03:00 | 0:01 | 8/3/0 | 3/0/0 | 1/0/11 | 2,880/34 | einfracz / qwen3.8-27b | 12 | 3/10 | 9/3 | 0 |

## Coverage

- **PubMed hits:** 584 matched, 73 returned
- **screened:** 6  ·  **relevant:** 6
- **records:** 11  ·  extracted 0  ·  needs review 8  ·  rejected 3  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Chu_2021_PAGE.pdf` | Wan-Yu Chu et al., Elucidating the effect of platelet bind…, PAGE (2021) | popPK | 9 |  |  | The study develops a quantitative PBPK model for vincristine and reports specific mechanistic parameter values (tubulin concentration, binding capacity) necessary for the model, though standard compartmental PK parameters (CL, V) are not explicitly listed as final numeric estimates. |

<sub>queue written 2026-12-07 13:02 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Barnett_2022 | irrelevant | 5 | 0 | The paper reports on a population pharmacokinetic model for vincristine, but the specific quantitative parameter values (clearance, volume, etc.) are not present in the provided evidence. |
| PGx | Barnett_2022 | not_relevant | 0 | 0 | The study investigates population pharmacokinetics and dosing in neonates/infants but does not report any association with gene variants or genotypes. |
| popPK | Beraldo-Neto_2024 | irrelevant | 0 | 0 | The paper is a proteomic study on multidrug resistance mechanisms in an in-vitro cell line, containing no pharmacokinetic parameters or quantitative disposition data for vincristine. |
| PGx | Beraldo-Neto_2024 | not_relevant | 0 | 0 | The paper investigates the cellular mechanisms of multidrug resistance in a leukemia cell line using proteomics and does not report any pharmacogenomic data (gene variants) affecting pharmacokinetic or pharmacodynamic parameters in patients. |
| popPK | Brandon_2025_PAGE | irrelevant | 2 | 0 | The paper focuses on software translation validation for vincristine models but reports only performance metrics (RMSE) and derived exposure parameters (Cmax, AUC) for specific patients, without extracting or presenting the underlying population PK parameter estimates (CL, V, etc.) in the evidence. |
| popPK | Błauż_2017 | irrelevant | 0 | 0 | This is an in-vitro study on drug-resistant cell lines, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for vincristine in a living organism. |
| PGx | Błauż_2017 | not_relevant | 1 | 0 | The paper describes cell line selection experiments to model MDR transporters, not a clinical or preclinical study linking specific human gene variants to pharmacokinetic or pharmacodynamic parameters of vincristine in vivo. |
| popPK | Casanova_2023 | irrelevant | 2 | 0 | The study evaluates the pharmacokinetics of the combination partners (regorafenib and irinotecan), while vincristine is used only as a standard-dose co-administered agent, and no specific PK parameters for vincristine are reported. |
| PGx | Casanova_2023 | not_relevant | 0 | 0 | The study reports population pharmacokinetics of regorafenib and irinotecan but does not investigate the effect of any gene variant or genotype on these PK parameters. |
| PGx | Centanni_2024 | not_relevant | 0 | 0 | CYP3A5 genotype was mentioned only in simulation population assumptions; no genotype effect on vincristine PK or PD parameters was estimated or reported. |
| PGx | Centanni_2024_2 | not_relevant | 2 | 0 | The text compares exposure-prediction approaches but gives no vincristine-specific genotype effect on a PK/PD parameter or fitted effect size. |
| popPK | Centanni_2026 | relevant | 9 | 0 | The study describes a quantitative three-compartment population PK model for vincristine, but the specific numeric parameter values (clearance, volume, etc.) are not present in the provided abstract or evidence text. |
| popPK | Cheon_2017 | irrelevant | 0 | 0 | The study focuses on the mechanism of P-gp inhibition by JAK2 inhibitors to sensitize cancer cells to vincristine (in-vitro), and does not report pharmacokinetic parameters (CL, V, t1/2) for vincristine. |
| PGx | Cheon_2017 | not_relevant | 0 | 0 | The paper describes the interaction of JAK2 inhibitors with P-gp in cancer cells and their effect on vincristine sensitivity, but it does not report a pharmacogenomic effect (gene variant/genotype) on vincristine PK or PD parameters. |
| popPK | Chieli_2009 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of P-gp inhibition using cell lines, with no pharmacokinetic parameters (CL, V, etc.) reported for vincristine. |
| PGx | Chieli_2009 | not_relevant | 0 | 0 | The study investigates the effect of plant extracts on P-gp activity in vitro, which is a mechanistic/herb-drug interaction study, not a report of a genetic variant affecting vincristine PK/PD. |
| popPK | Chopra_2016 | irrelevant | 0 | 0 | Vincristine is only an in-vitro comparator, and no vincristine pharmacokinetic parameters are reported. |
| PD | Chopra_2016 | not_relevant | 0 | 0 | The paper focuses on the mechanism of action of AK301 and compares it to vincristine using fixed concentrations (e.g., 500 nM) without reporting a dose-response curve or numeric PD parameters for vincristine. |
| popPK | Clarion_2012 | irrelevant | 0 | 0 | The paper focuses on the synthesis and in vitro antiproliferative activity of new oxaphosphinane compounds, with vincristine serving only as a comparator for toxicity, and contains no pharmacokinetic data. |
| PD | Clarion_2012 | not_relevant | 0 | 0 | The paper focuses on the synthesis and in vitro screening of new oxaphosphinane compounds, mentioning vincristine only as a qualitative comparator for toxicity and potency without providing any exposure-response or dose-response data for vincristine. |
| PGx | Clarion_2012 | not_relevant | 0 | 0 | The paper reports on the synthesis and in vitro antiproliferative activity of a new drug candidate (oxaphosphinane), mentioning vincristine only as a negative control for toxicity, without investigating any pharmacogenomic effects on vincristine's PK/PD. |
| popPK | Dennison_2006 | irrelevant | 3 | 1 | The study is in-vitro mechanistic research identifying metabolites and comparing intrinsic clearances of specific enzymes, not a population-pharmacokinetic study reporting systemic disposition parameters (CL, V, T1/2) for the subject. |
| PGx | Dennison_2006 | not_relevant | 4 | 0 | The paper presents in vitro enzyme kinetics (CYP3A4 vs CYP3A5) but does not report in vivo pharmacokinetic or pharmacodynamic changes driven by human genotypes. |
| popPK | Deshpande_2016 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics (sedation score) of acepromazine in dogs, and vincristine is only mentioned in the background as a drug to which the mutant dogs are susceptible, with no pharmacokinetic data for vincristine reported. |
| PGx | Deshpande_2016 | not_relevant | 0 | 0 | The study investigates the pharmacogenomic effect of the ABCB1 mutation on Acepromazine sedation, not Vincristine. |
| popPK | Fleming_2026 | irrelevant | 0 | 0 | The study focuses on the molecular mechanisms of chemotherapy resistance (chromatin changes, gene expression) in a xenograft model, not on pharmacokinetic parameter estimation. |
| PGx | Fleming_2026 | not_relevant | 0 | 0 | The paper describes epigenetic mechanisms of chemotherapy resistance (ABCB1 upregulation) rather than the effect of a specific germline gene variant on a PK or PD parameter. |
| popPK | Guilhaumou_2011 | relevant | 10 | 2 | The study is a population pharmacokinetic model of vincristine in humans, but the specific numeric parameter values (CL, V, etc.) are not provided in the extracted text. |
| PGx | Guilhaumou_2011 | not_relevant | 0 | 0 | The study explicitly concludes that the investigated CYP3A4, CYP3A5, and ABCB1 polymorphisms did not significantly affect vincristine pharmacokinetics. |
| popPK | Gutierrez-Camino_2018 | irrelevant | 0 | 0 | The study is a pharmacogenetic analysis of miRNA SNPs associated with vincristine neurotoxicity, reporting odds ratios rather than quantitative pharmacokinetic parameters like clearance or volume. |
| PGx | Gutierrez-Camino_2018 | not_relevant | 4 | 3 | The study reports associations between miRNA SNPs and VCR-induced neurotoxicity (an adverse event/PD outcome), but it does not report quantified changes in specific PK parameters (e.g., clearance, AUC) or defined PD parameters (e.g., EC50). |
| popPK | Harker_1985 | irrelevant | 0 | 0 | The paper is an in-vitro study on multidrug resistance mechanisms in cancer cell lines, not a pharmacokinetic study reporting disposition parameters for vincristine. |
| PGx | Harker_1985 | not_relevant | 2 | 0 | The study focuses on doxorubicin resistance mechanisms in cell lines and mentions cross-resistance to vincristine, but does not report any gene variant/genotype/phenotype effects on specific PK or PD parameters for vincristine. |
| popPK | Hofman_2021 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of drug resistance using HepG2 cells and does not report any quantitative pharmacokinetic parameters (e.g., CL, V, t1/2) for vincristine. |
| PGx | Hofman_2021 | not_relevant | 0 | 0 | The study explicitly states that the pharmacological activity of vincristine was not influenced by CYP3A4 or CYP3A5 overexpression, reporting a null result rather than a pharmacogenomic effect. |
| PD | Igarashi_2021 | not_relevant | 0 | 0 | The text only reports pharmacokinetic (PK) variability parameters (IIV, residual error) for a population PK model and contains no pharmacodynamic (PD) or exposure-response data. |
| PGx | Igarashi_2021 | not_relevant | 1 | 10 | The text reports population pharmacokinetic variability estimates for a model using body surface area and age as covariates, with no mention of gene variants, genotypes, or pharmacogenomic effects. |
| popPK | Kellie_1988 | irrelevant | 0 | 0 | The study focuses on the efficacy of ifosfamide in neuroblastoma; vincristine is only mentioned as part of a combination chemotherapy regimen and no PK parameters are reported. |
| PGx | Kellie_1988 | not_relevant | 0 | 0 | The paper evaluates the clinical efficacy of ifosfamide in neuroblastoma and contains no pharmacogenomic analysis of vincristine. |
| popPK | Knoerl_2025 | irrelevant | 0 | 0 | The study focuses on the association between CEP72 genotype and chemotherapy-induced peripheral neuropathy (CIPN) severity, reporting no pharmacokinetic parameters (e.g., clearance, volume) for vincristine. |
| PGx | Knoerl_2025 | not_relevant | 6 | 0 | While it explores a pharmacogenomic association with a PD-like toxicity (CIPN), the text reports non-significant results and does not contain the quantitative effect sizes or specific PK/PD parameter values required for extractability. |
| popPK | Kurian_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of CITCO and the prodrug cyclophosphamide (CPA) in mice, with vincristine serving only as a component of the CHOP combination therapy without specific PK parameter reporting. |
| PGx | Kurian_2020 | not_relevant | 2 | 3 | The study investigates the effect of a CAR agonist (CITCO) on the PK of cyclophosphamide in mice, not the effect of a gene variant on vincristine. |
| popPK | Kwan_2024 | irrelevant | 0 | 0 | The paper is a clinical case report focusing on the adverse effects of 6-mercaptopurine and methotrexate, and while vincristine is mentioned as part of the chemotherapy regimen, no pharmacokinetic parameters for vincristine are reported. |
| PGx | Kwan_2024 | not_relevant | 0 | 0 | The paper describes altered metabolism of mercaptopurine (6MP), not vincristine. |
| popPK | Lee_1989 | irrelevant | 0 | 0 | The paper is a mechanistic study on Adriamycin resistance where vincristine is mentioned only as a comparator drug showing no cross-resistance, with no PK parameters reported. |
| PGx | Lee_1989 | not_relevant | 0 | 0 | The paper studies resistance mechanisms to Adriamycin (Doxorubicin) in murine models and does not report pharmacogenomic effects on the PK or PD of vincristine. |
| popPK | Levêque_1996 | irrelevant | 0 | 0 | The paper is a clinical pharmacokinetic review of vinorelbine, not vincristine, which is only mentioned as a structural relative. |
| PGx | Levêque_1996 | not_relevant | 0 | 0 | The paper focuses exclusively on the pharmacokinetics of vinorelbine and does not report any pharmacogenomic effects on vincristine. |
| popPK | Lewis_2017 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of drug resistance (cell survival) and does not report any quantitative pharmacokinetic parameters (CL, V, half-life) for vincristine. |
| PGx | Lewis_2017 | not_relevant | 1 | 2 | The paper reports that ABCG2 does not confer resistance to vincristine (no effect), and it does not report specific pharmacokinetic or pharmacodynamic parameter changes (e.g., AUC, IC50 values) quantified as a function of the genotype. |
| popPK | Li_2024 | relevant | 5 | 3 | The study investigates vincristine disposition in mouse models and reports relative exposure changes (e.g., 1.15-fold increase in Cyp3a(-/-) mice), but absolute quantitative PK parameters (CL, V) are not explicitly listed in the provided text. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and exposure-response of rituximab, not vincristine, which is only mentioned as a component of the R-CHOP regimen. |
| PD | Liu_2022 | not_relevant | 0 | 0 | The paper analyzes the exposure-response relationship for rituximab, not vincristine. |
| PGx | Liu_2022 | not_relevant | 0 | 0 | The paper focuses on the exposure-response relationship of rituximab in DLBCL patients and does not report pharmacogenomic effects on the PK or PD of vincristine. |
| popPK | Mao_2024 | irrelevant | 0 | 0 | The paper investigates gene expression patterns and drug sensitivity predictions, not pharmacokinetic parameters or disposition models for vincristine. |
| PGx | Mao_2024 | not_relevant | 2 | 2 | The paper reports associations between gene expression levels and drug sensitivity (PD) but does not specify a gene variant/genotype, nor does it report specific changes in PK parameters (like AUC or CL) for vincristine. |
| popPK | Marques_2021 | irrelevant | 0 | 0 | The study focuses on the anti-MDR mechanism of quercetin, using vincristine only as a comparator agent in cytotoxicity assays without reporting any pharmacokinetic parameters for vincristine. |
| PGx | Marques_2021 | not_relevant | 0 | 0 | The paper investigates the effect of quercetin on drug resistance in cell lines, not the effect of a specific gene variant on vincristine PK/PD. |
| popPK | Martin-Guerrero_2019 | irrelevant | 0 | 0 | The study investigates pharmacodynamic genetic variants associated with neurotoxicity, not pharmacokinetic parameters such as clearance or volume of distribution. |
| PGx | Martin-Guerrero_2019 | not_relevant | 0 | 0 | The study reports no significant association between genetic variants and vincristine neurotoxicity, failing to demonstrate a pharmacogenomic effect. |
| popPK | Mealey_2015 | irrelevant | 0 | 0 | The paper is a review of P-glycoprotein-mediated drug interactions and does not report quantitative pharmacokinetic parameters for vincristine. |
| PGx | Mealey_2015 | not_relevant | 0 | 0 | The paper is a review of P-glycoprotein-mediated drug-drug interactions, not pharmacogenomic effects of gene variants on vincristine. |
| popPK | Mealey_2017 | irrelevant | 0 | 0 | The paper describes the development of a cell line for P-glycoprotein assays and does not report pharmacokinetic parameters for vincristine. |
| PGx | Mealey_2017 | not_relevant | 0 | 0 | The paper describes the establishment of a cell line for testing P-gp substrates and does not report in vivo pharmacokinetic or pharmacodynamic data linked to specific gene variants. |
| popPK | Mehrdadi_2024 | irrelevant | 0 | 0 | The study is a clinical evaluation of taste changes in pediatric oncology patients and identifies vincristine only as a risk factor, reporting no pharmacokinetic parameters. |
| PGx | Mehrdadi_2024 | not_relevant | 0 | 0 | The paper describes the prevalence of taste changes in pediatric cancer patients and identifies recent vincristine exposure as a risk factor, but it does not report any pharmacogenomic effects or genetic variants influencing PK/PD parameters. |
| popPK | Michaelis_2016 | irrelevant | 0 | 0 | The study investigates the effect of pirinixic acid derivatives on ABCB1-mediated transport of vincristine in vitro, rather than modeling the pharmacokinetic parameters (CL, V, etc.) of vincristine itself. |
| PGx | Michaelis_2016 | not_relevant | 0 | 0 | The paper investigates the effect of pirinixic acid derivatives on ABCB1-mediated vincristine transport, but does not report any gene variants or genotypes affecting vincristine PK or PD parameters. |
| PGx | Moore_2011 | not_relevant | 5 | 5 | The study aimed to assess the effect of CYP3A5 genotype on vincristine pharmacodynamics, but the results showed no significant correlation or pharmacogenomic effect due to lack of genetic variability in the sample. |
| popPK | Mortensen_2024 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of neurotoxicity and transport in iPSC-derived neurons, not a pharmacokinetic study reporting disposition parameters for vincristine. |
| PGx | Mortensen_2024 | not_relevant | 2 | 0 | The paper studies the effect of transporter inhibitors on drug uptake and toxicity in a cell model, but it does not report pharmacogenomic effects (based on gene variants/genotypes) on PK or PD parameters. |
| popPK | Mufti_2024 | irrelevant | 0 | 0 | The study is a genome-wide association study (GWAS) investigating genetic risk factors for vincristine-induced peripheral neuropathy, not a pharmacokinetic study reporting quantitative disposition parameters. |
| PGx | Mufti_2024 | not_relevant | 0 | 0 | The paper reports a GWAS identifying genetic risk factors for the adverse effect of neuropathy, but does not analyze or report changes in pharmacokinetic (e.g., AUC, Cmax) or pharmacodynamic (e.g., drug concentration response) parameters. |
| popPK | Nakayama_2024 | irrelevant | 0 | 0 | The study is an in vitro mechanistic/cytotoxicity assay examining drug sensitivity and ABCB1 expression, reporting no pharmacokinetic parameters for vincristine. |
| PGx | Nakayama_2024 | not_relevant | 1 | 2 | The study assesses cell sensitivity to vincristine in everolimus-resistant lines and correlates it with ABCB1 expression, but it does not report a specific gene variant/genotype effect on a PK or PD parameter of vincristine. |
| popPK | Olszewska-Słonina_2004 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of cytotoxicity and apoptosis in mouse melanoma cells, not a pharmacokinetic study reporting disposition parameters for vincristine. |
| PGx | Olszewska-Słonina_2004 | not_relevant | 0 | 0 | The study investigates differential susceptibility of two distinct mouse melanoma cell lines (B16 vs CLS91) to vincristine, which is a phenotypic comparison rather than a pharmacogenomic effect linked to a specific gene variant or genotype. |
| PGx | Owellen_1977 | not_relevant | 0 | 0 | The paper describes general pharmacokinetics of vincristine and vindesine without reporting any gene variants, genotypes, or pharmacogenomic effects. |
| popPK | Raynaud_1993 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of 1069C85, not vincristine, which is only mentioned as a reference for resistance. |
| PGx | Raynaud_1993 | not_relevant | 0 | 0 | The paper describes an HPLC assay for a novel drug (1069C85) and its PK in mice; it does not report any pharmacogenomic effect on vincristine. |
| popPK | Rossi_2017 | irrelevant | 0 | 0 | The study focuses on liquid biopsy genotyping for lymphoma diagnosis and monitoring, not the pharmacokinetic parameters of vincristine, which is only mentioned as part of the chemotherapy regimen (R-CHOP). |
| PGx | Rossi_2017 | not_relevant | 0 | 0 | The paper focuses on tumor liquid biopsy for tracking clonal evolution and resistance to R-CHOP, not on host pharmacogenomics affecting vincristine PK or PD. |
| popPK | Rosson_2002 | irrelevant | 1 | 0 | This is an in-vitro pharmacodynamic study measuring drug sensitivity (IC50/EC50) rather than a pharmacokinetic study reporting quantitative disposition parameters (CL, V, t1/2) for vincristine. |
| PGx | Rosson_2002 | not_relevant | 0 | 0 | The paper evaluates p53 pathway function in response to DNA-damaging drugs but does not report any pharmacogenomic effects of gene variants on the pharmacokinetics or pharmacodynamics of vincristine. |
| popPK | Roundhill_2019 | irrelevant | 0 | 0 | The study focuses on cancer stem-like cells and drug resistance mechanisms (transporters ABCG1/Pgp), not on pharmacokinetic parameters for vincristine. |
| PD | Roundhill_2019 | not_relevant | 1 | 0 | The paper discusses drug resistance mechanisms in osteosarcoma cells and mentions vincristine resistance qualitatively, but it does not report any exposure-response or dose-response analysis with numeric PD parameters for vincristine. |
| PGx | Roundhill_2019 | not_relevant | 2 | 5 | The study reports drug resistance (PD) to vincristine mediated by Pgp expression in cancer stem-like cells, which is a mechanistic/cellular phenotype, not a clinical pharmacogenomic effect of a specific gene variant on a PK/PD parameter in patients. |
| PGx | Sabnis_2019 | not_relevant | 2 | 8 | The paper reports that pharmacologic ABCB1 inhibition lowers vincristine IC50 in cell lines, but does not report a gene variant/genotype/phenotype effect on a vincristine PK or PD parameter. |
| popPK | Samineni_2022 | irrelevant | 0 | 0 | The PopPK analysis is for venetoclax; vincristine is only a co-administered R-CHOP component, with no vincristine PK values reported. |
| PD | Samineni_2022 | not_relevant | 0 | 0 | The paper reports exposure-response analyses for venetoclax, not vincristine; no PD parameters for vincristine are provided. |
| popPK | Shalaby_2024 | irrelevant | 0 | 0 | The study investigates CYP3A5 genetic polymorphism and toxicity/efficacy outcomes, reporting no quantitative pharmacokinetic parameters (CL, V, ka) for vincristine. |
| popPK | Syed_2021 | irrelevant | 0 | 0 | The study focuses on the computational design and in vitro testing of P-glycoprotein inhibitors to reverse drug resistance, containing no pharmacokinetic disposition parameters for vincristine. |
| PGx | Syed_2021 | not_relevant | 0 | 0 | The study reports the efficacy of a P-gp inhibitor on vincristine resistance in cell lines, not the effect of a human gene variant on vincristine PK/PD. |
| PGx | Toksvang_2022 | not_relevant | 0 | 0 | The paper discusses vincristine pulse therapy but reports no gene-variant effect on a vincristine pharmacokinetic or pharmacodynamic parameter. |
| popPK | Toso_1995 | irrelevant | 0 | 0 | The paper is a review of vinorelbine, a different drug, and does not provide quantitative PK parameters for vincristine. |
| PGx | Toso_1995 | not_relevant | 0 | 0 | The paper reviews the properties of vinorelbine and does not report any pharmacogenomic effects on vincristine. |
| popPK | Tsuruo_1981 | irrelevant | 0 | 0 | This is an in vitro study measuring cytotoxic drug sensitivity (growth inhibition), not a pharmacokinetic study reporting disposition parameters for vincristine. |
| PGx | Tsuruo_1981 | not_relevant | 0 | 0 | The study compares drug sensitivity in murine tumor subpopulations and metastases but does not investigate specific human gene variants or genotypes affecting vincristine PK/PD. |
| popPK | Wilde_2007 | irrelevant | 3 | 0 | While the study uses population PK methods on a regimen containing vincristine, it focuses on toxicity drivers for etoposide and cyclophosphamide, and no specific quantitative PK parameters for vincristine are present in the provided evidence. |
| PGx | Wilde_2007 | not_relevant | 2 | 1 | The study reports population pharmacokinetics and general CYP3A4 involvement but does not report specific gene variant/genotype effects on vincristine PK/PD parameters. |
| popPK | Yuan_2025 | relevant | 10 | 0 | The study describes a population PK/PD model for vincristine, but the specific numeric parameter values are not present in the provided text evidence. |
| PGx | Yuan_2025 | not_relevant | 5 | 0 | The study reports that ABCB1-rs1128503 genotype significantly improved the PopPK model fit (indicating a pharmacokinetic effect), but no specific quantitative effect sizes or parameter estimates for the genotype are provided in the text. |
| popPK | Zats_2025_PAGE | relevant | 8 | 2 | The paper describes a population PK model for vincristine but the text only reports performance metrics (RMSE, bias) rather than the specific quantitative disposition parameter values (CL, V), which are likely in figures or supplementary material not provided. |
| popPK | Zhou-Pan_1993 | irrelevant | 0 | 0 | The study focuses on in vitro vinblastine metabolism; vincristine is only mentioned as an inhibitor/comparator without any PK parameters reported. |
| PGx | Zhou-Pan_1993 | not_relevant | 0 | 0 | The paper focuses on vinblastine metabolism and CYP3A4 activity, and only speculates that vincristine metabolism might also be influenced, without reporting actual pharmacogenomic data for vincristine. |
| popPK | Zhou_2018 | irrelevant | 0 | 0 | This is a clinical case report regarding an adverse drug reaction involving vindesine (a different drug) and itraconazole, with no quantitative pharmacokinetic parameters reported for vincristine or vindesine. |
| PGx | Zhou_2018 | not_relevant | 2 | 1 | The paper reports a case of adverse drug interaction driven by a CYP3A5 genotype, but it focuses on a clinical event (SIADH/neurotoxicity) without reporting quantitative changes in pharmacokinetic (e.g., AUC, Cmax) or pharmacodynamic parameters. |
| popPK | Zwep_2026_PAGE | irrelevant | 0 | 0 | The study focuses on a statistical method (copulas) for assessing model suitability and does not report original quantitative pharmacokinetic parameter values (CL, V, Q, ka) for vincristine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvincristine%5D&amp;body=Drug%3A%20vincristine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_vincristine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 13:02 UTC</sub>
