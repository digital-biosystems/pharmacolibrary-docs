<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;P02C&quot;,&quot;href&quot;:&quot;atc/P02C.md&quot;},{&quot;label&quot;:&quot;albendazole&quot;,&quot;href&quot;:&quot;drugs/drug_albendazole/&quot;},{&quot;label&quot;:&quot;Li_2024 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Albendazole_Algorta2022_reference&quot;,&quot;label&quot;:&quot;Algorta_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_albendazole/Albendazole_Algorta2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Albendazole_Chhonker2023_reference&quot;,&quot;label&quot;:&quot;Chhonker_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_albendazole/Albendazole_Chhonker2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Albendazole_Formentini2001_reference&quot;,&quot;label&quot;:&quot;Formentini_2001_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_albendazole/Albendazole_Formentini2001_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Albendazole_Fimbo2023_reference&quot;,&quot;label&quot;:&quot;Fimbo_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_albendazole/Albendazole_Fimbo2023_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# albendazole — `Albendazole_Li2024_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">horse</span>

> No value for albendazole's clearance, volume of distribution and absorption lag time — all 8 extracted parameters describe albendazole sulphoxide (ABZSO), not albendazole; t3_topology_template (+2 more).

<div class="pk-model-meta" hidden drug="albendazole" model-id="Albendazole_Li2024_reference" status="model_quarantined" stale="false" population="donkeys" measured-compound="albendazole sulphoxide" parameterization="apparent" topology="parent_metabolite"></div>

## Citation
Li Z, Qin X, Wang C, Liu W. Pharmacokinetics and tissue residues of albendazole sulphoxide and its metabolites in donkey after intramuscular injection. Veterinary medicine and science 10(3):e1393 (2024).
  ·  DOI: [10.1002/vms3.1393](https://doi.org/10.1002/vms3.1393)

## Population and dosing

**Population:** donkeys · condition healthy · age group adult · n = 5.

**Dosing:** 525 mg, im, multiple, every 24 h.

> **Species: horse.** This record comes from an animal study (horse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 8 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kel_albendazole_sulphoxide_abzso kabs_albendazole_sulphoxide_abzso t1_2z_albendazole_sulphoxide_abzso tmax_albendazole_sulphoxide_abzso cmax_albendazole_sulphoxide_abzso v_f_albendazole_sulphoxide_abzso auc_albendazole_sulphoxide_abzso clb_albendazole_sulphoxide_abzso"></div>

| label | parameter | value | unit |
|---|---|---|---|
| K e | kel | 1 | 1/h |
| K a | kabs | 1 | 1/h |
| t1/2ke | t1/2z | 0.67 | h |
| T max | tmax | 3.01 | h |
| C max | Cmax | 0.58 | μg/mL |
| Vd/F | V/F | 10.92 | L/kg |
| AUC | AUC | 12.81 | μg·h/mL |
| CLb | CLb | 0.59 | L/h/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_albendazole/Albendazole_Li2024_reference/Albendazole_Li2024_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.048). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">horse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No value for albendazole's clearance, volume of distribution and absorption lag time — all 8 extracted parameters describe albendazole sulphoxide (ABZSO), not albendazole; t3_topology_template (+2 more).**

The model was built, but albendazole's clearance, volume of distribution and absorption lag time had no value, so a library placeholder stood in and the model was held back rather than published with an invented number. A reported unit could not be converted (Cmax and AUC), so that value has no SI equivalent. Extracted — albendazole sulphoxide (ABZSO): kel 1 1/h, kabs 1 1/h, t1/2z 0.67 h, tmax 3.01 h, Cmax 0.58 μg/mL, V/F 10.9 L/kg, AUC 12.8 μg·h/mL, CLb 0.59 L/h/kg.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has albendazole sulphoxide, the second reading albendazole; it also differs on 19 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| K e | `Q47` · kel | 1 | 1/h | 0.0002778 | 1/s | 1/h | space_fold (0.95) | vms31393-tbl-0003:row2:col1, vms31393-tbl-0003:row2:col2, vms31393-tbl-0003:row2:col3 |
| K a | `Q49` · kabs | 1 | 1/h | 0.0002778 | 1/s | 1/h | space_fold (0.95) | vms31393-tbl-0003:row3:col1, vms31393-tbl-0003:row3:col2, vms31393-tbl-0003:row3:col3 |
| t1/2ke | `Q57` · t1/2z | 0.67 | h | 2412 | s | h | exact (1) | vms31393-tbl-0003:row4:col2, vms31393-tbl-0003:row4:col3 |
| T max | `Q56` · tmax | 3.01 | h | 1.084e+04 | s | h | space_fold (0.95) | vms31393-tbl-0003:row6:col2, vms31393-tbl-0003:row6:col3 |
| C max | `Q32` · Cmax | 0.58 | μg/mL |  |  | μg/mL | space_fold (0.95) | vms31393-tbl-0003:row7:col2, vms31393-tbl-0003:row7:col3 |
| Vd/F | `Q76` · V/F | 10.92 | L/kg | 0.7644 | m3 | L | exact (1) | vms31393-tbl-0003:row8:col2, vms31393-tbl-0003:row8:col3 |
| AUC | `Q88` · AUC | 12.81 | μg·h/mL |  |  | μg·h/mL | exact (1) | vms31393-tbl-0003:row9:col2, vms31393-tbl-0003:row9:col3 |
| CLb | `Q23` · CLb | 0.59 | L/h/kg | 1.147e-05 | m3/s | L/h | exact (1) | vms31393-tbl-0003:row10:col2, vms31393-tbl-0003:row10:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'units' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'A' — extend the ontology if this is a real PK parameter (source ['vms31393-tbl-0003:row1:col2', 'vms31393-tbl-0003:row1:col3'])
- dropped duplicate Q57 ('t 1/2 K e', value '12.93') — already have one for this compound
- dropped value-less row: 'TABLE 3. Pharmacokinetic parameters of ABZSO and its ABZSO2 in donkey following IM injection (n = 5). Abbreviations: AUC, area under curve; CLb, total body clearance of the drug; C max, the maximum plasma concentration; Ka, absortion rate constant; Ke, elimination rate constant; t 1/2ka, absorption half‐life of the drug; t 1/2 K e, elimination half‐life of the drug; T max, the time‐point of maximum plasma concentration; Vd/F, extensive apparent volume of the central compartment.'
- implicit units: 'K e' → 1/h (from the popPK convention: 'No unit stated for Ke; first-order rate constants conventionally in 1/h, consistent with t1/2ke = 0.693/Ke and half-live')
- implicit units: 'K a' → 1/h (from the popPK convention: 'No unit stated for Ka; first-order absorption rate constant conventionally in 1/h.')
- implicit units: 't1/2ke' → h (from the paper text: '"The t1/2ke of ABZSO was 0.67 h" (abstract and text).')
- implicit units: 'T max' → h (from the paper text: '"the C max and the T p were calculated as 0.58 μg mL−1 and 3.01 h".')
- implicit units: 'C max' → μg/mL (from the paper text: '"The maximum plasma concentration (C max) of ABZSO with 0.58 μg mL−1".')
- implicit units: 'Vd/F' → L/kg (from the paper text: '"The Vd/F of ABZSO was estimated to be 10.92 L kg−1".')
- implicit units: 'AUC' → μg·h/mL (from the paper text: '"AUC (μg mL−1 h) = M (1/Ke–1/Ka)"; AUC of ABZSO was 12.81 μg mL−1 h.')
- implicit units: 'CLb' → L/h/kg (from the paper text: '"The total clearance (CLb) of ABZSO was computed as 0.59 L (h kg)−1".')
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=albendazole sulphoxide
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: PK_3M_9C — formed from central; parent 1, metabolites [0]
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=compartmental; 11/11 row label(s) assigned, 10 linked by role; re-tagged parent→albendazole sulphoxide (ABZSO) ×22
- skipped review gap-fill of V2: primary is PARENT_METABOLITE (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- unparsed cell vms31393-tbl-0003:row1:col1 = 'μg mL−1'
- unparsed cell vms31393-tbl-0003:row7:col1 = 'μg mL−1'
- unparsed cell vms31393-tbl-0003:row8:col1 = 'L kg−1'
- unparsed cell vms31393-tbl-0003:row9:col1 = 'μg mL−1h'
- unparsed cell vms31393-tbl-0003:row10:col1 = 'L (h kg)−1'
- LLM selected parameter table(s) 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.048 (1/21 fields) | 20 |

<details><summary>20 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['albendazole sulphoxide', 'albendazole sulfone', 'metabolism']] | [['albendazole', 'albendazole sulphoxide', 'metabolism'], ['albendazole sulphoxide', 'albendazole sulfone', 'metabolism'], ['albendazole sulfone', 'albendazole sulfone amine', 'metabolism']] | mismatch |
| `gpt-oss-120b` | `parameters[a]` |  | 0.52 | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc]` |  | 10.38 | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc]` | 12.81 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[c max]` |  | 0.43 | only_one_extracted |
| `gpt-oss-120b` | `parameters[c max]` | 0.58 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clb]` |  | 0.72 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clb]` | 0.59 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k a]` |  | 1.02 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k a]` | 1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k e]` |  | 0.05 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k e]` | 1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t max]` |  | 3.14 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t max]` | 3.01 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2ke]` |  | 0.68 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2ke]` | 0.67 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vd/f]` |  | 15.07 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vd/f]` | 10.92 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | albendazole sulphoxide | albendazole | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | albendazole sulphoxide | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q23 | pass | [length] ** 3 / [time] |  | ['vms31393-tbl-0003:row10:col2', 'vms31393-tbl-0003:row10:col3'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['vms31393-tbl-0003:row7:col2', 'vms31393-tbl-0003:row7:col3'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['vms31393-tbl-0003:row2:col1', 'vms31393-tbl-0003:row2:col2', 'vms31393-tbl-0003:row2:col3'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['vms31393-tbl-0003:row3:col1', 'vms31393-tbl-0003:row3:col2', 'vms31393-tbl-0003:row3:col3'] |
| C5_dimension_Q56 | pass | [time] |  | ['vms31393-tbl-0003:row6:col2', 'vms31393-tbl-0003:row6:col3'] |
| C5_dimension_Q57 | pass | [time] |  | ['vms31393-tbl-0003:row4:col2', 'vms31393-tbl-0003:row4:col3'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['vms31393-tbl-0003:row8:col2', 'vms31393-tbl-0003:row8:col3'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['vms31393-tbl-0003:row9:col2', 'vms31393-tbl-0003:row9:col3'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q23 | pass | clearance within physiological range | 41.3 L/h | ['vms31393-tbl-0003:row10:col2', 'vms31393-tbl-0003:row10:col3'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 764 L | ['vms31393-tbl-0003:row8:col2', 'vms31393-tbl-0003:row8:col3'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_param_coverage |  | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template |  | fail | parent_metabolite → PK_3M_9C* | PK_1C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | defaulted_parameters: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.048 (1 of 21 compared fields agree, 17 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.048 | cross-check contradicted by a second reader: verdict disputed; agreement 0.048 (1 of 21 compared fields agree, 17 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_cmax | reference | skipped | 0.58 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmax | reference | skipped | 0.43 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_t_half_terminal | reference | skipped |  |  |  | no simulated metric for this quantity (single reference sim) |
| T1_t_half_terminal | reference | skipped | 3.01 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_t_half_terminal | reference | skipped | 3.14 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_t_half_terminal | reference | skipped | 0.67 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_t_half_terminal | reference | skipped | 12.93 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_t_half_terminal | reference | skipped |  |  |  | no simulated metric for this quantity (single reference sim) |
| T1_t_half_terminal | reference | skipped | 12.93 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_t_half_terminal | reference | skipped | 14.46 |  |  | no simulated metric for this quantity (single reference sim) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. [Report a problem with this record](https://github.com/pharmacolibrary/pharmacolibrary.github.io/issues/new?title=%5Balbendazole%5D%20Albendazole_Li2024_reference&body=Drug%3A%20albendazole%0ARecord%3A%20Albendazole_Li2024_reference%0APaper%3A%20Li_2024%0APage%3A%20https%3A//pharmacolibrary.github.io/%23/drugs/drug_albendazole/Albendazole_Li2024_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A)</sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 10:02 UTC</sub>
