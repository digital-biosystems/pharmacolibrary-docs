<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;M01A&quot;,&quot;href&quot;:&quot;atc/M01A.md&quot;},{&quot;label&quot;:&quot;flurbiprofen&quot;,&quot;href&quot;:&quot;drugs/drug_flurbiprofen/&quot;},{&quot;label&quot;:&quot;Loisios-Konstantinidis_2020_2 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Flurbiprofen_Aarons1991_reference&quot;,&quot;label&quot;:&quot;Aarons_1991_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_flurbiprofen/Flurbiprofen_Aarons1991_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# flurbiprofen — `Flurbiprofen_LoisiosKonstantinidis2020v2_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Km, CLint and CL/F have no unit.

<div class="pk-model-meta" hidden drug="flurbiprofen" model-id="Flurbiprofen_LoisiosKonstantinidis2020v2_reference" status="needs_review" stale="false" population="healthy volunteers" measured-compound="flurbiprofen" parameterization="apparent" topology="1C"></div>

## Citation
Loisios-Konstantinidis I, Cristofoletti R, Jamei M, Turner D, Dressman J. Physiologically Based Pharmacokinetic/Pharmacodynamic Modeling to Predict the Impact of CYP2C9 Genetic Polymorphisms, Co-Medication and Formulation on the Pharmacokinetics and Pharmacodynamics of Flurbiprofen. Pharmaceutics 12(11) (2020).
  ·  DOI: [10.3390/pharmaceutics12111049](https://doi.org/10.3390/pharmaceutics12111049)

## Population and dosing

**Population:** healthy volunteers · condition healthy · age group adult.

**Dosing:** 50, 100, 200, 300, 400, 600 mg, oral, single.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CL/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 8 extracted, plus 15 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="mw_flurbiprofen fu_flurbiprofen km_flurbiprofen vss_flurbiprofen kp_flurbiprofen cyp2c9_isef_flurbiprofen clint_flurbiprofen clr_flurbiprofen theta_q66_cyp2c9_flurbiprofen theta_km_cyp2c9_flurbiprofen theta_q66_cyp2c9_flurbiprofen_2 theta_km_cyp2c9_flurbiprofen_2 theta_q66_cyp2c9_flurbiprofen_3 theta_km_cyp2c9_flurbiprofen_3 theta_q66_cyp2c9_flurbiprofen_4 theta_km_cyp2c9_flurbiprofen_4 theta_q66_cyp2c9_flurbiprofen_5 theta_km_cyp2c9_flurbiprofen_5 theta_q66_ugt2b7_flurbiprofen theta_km_ugt2b7_flurbiprofen theta_q66_ugt1a9_flurbiprofen theta_km_ugt1a9_flurbiprofen cl_f_flurbiprofen"></div>

| label | parameter | value | unit |
|---|---|---|---|
| MW (g/mol) | MW | 244.3 | g/mol |
| Fraction unbound in plasma | fu | 0.01 |  |
| logKm:w neutral | Km | 5.37 |  |
| Vss (L/kg) | Vss | 0.074 | L/kg |
| Kp scalar | Kp | 0.7 |  |
| cyp2c9_isef | cyp2c9_isef | 0.3 |  |
| Additional HLM liver CLint (μL/min/mg proein) | CLint | 7.88 | μL/min/mg proein |
| Clrenal (L/h) | CLR | 0.066 | L/h |
| theta_q66_cyp2c9 | theta_q66_cyp2c9 | 15.79 |  |
| theta_km_cyp2c9 | theta_km_cyp2c9 | 8.756 |  |
| theta_q66_cyp2c9 | theta_q66_cyp2c9 | 11.53 |  |
| theta_km_cyp2c9 | theta_km_cyp2c9 | 8.756 |  |
| theta_q66_cyp2c9 | theta_q66_cyp2c9 | 9.55 |  |
| theta_km_cyp2c9 | theta_km_cyp2c9 | 8.756 |  |
| theta_q66_cyp2c9 | theta_q66_cyp2c9 | 10.04 |  |
| theta_km_cyp2c9 | theta_km_cyp2c9 | 10.39 |  |
| theta_q66_cyp2c9 | theta_q66_cyp2c9 | 8.901 |  |
| theta_km_cyp2c9 | theta_km_cyp2c9 | 23.25 |  |
| theta_q66_ugt2b7 | theta_q66_ugt2b7 | 119.7 |  |
| theta_km_ugt2b7 | theta_km_ugt2b7 | 50.21 |  |
| theta_q66_ugt1a9 | theta_q66_ugt1a9 | 3.286 |  |
| theta_km_ugt1a9 | theta_km_ugt1a9 | 182.2 |  |
| predictions of CL/F | CL/F | 74 | % |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_flurbiprofen/Flurbiprofen_LoisiosKonstantinidis2020v2_reference/Flurbiprofen_LoisiosKonstantinidis2020v2_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.783). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Km, CLint and CL/F have no unit.**

Without a unit the value cannot be converted, so the model cannot use it. A reported unit could not be converted (MW, CLint and CL/F), so that value has no SI equivalent. Extracted — flurbiprofen: MW 244 g/mol, fu 0.01, Km 5.37, Vss 0.074 L/kg, Kp 0.7, CLint 7.88 μL/min/mg proein, CLR 0.066 L/h, CL/F 74 %.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of adequacy of cl/f prediction: this record has none, the second reading 74; it also differs on 4 more fields. That field does not shape the model.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| MW (g/mol) | `Q374` · MW | 244.3 | g/mol |  |  | g/(m·ol) | exact (1) | pharmaceutics-12-01049-t003:row3:col1 |
| Fraction unbound in plasma | `Q46` · fu | 0.01 |  |  |  |  | llm_confirmed (0.6) | pharmaceutics-12-01049-t003:row7:col1 |
| logKm:w neutral | `Q1` · Km | 5.37 |  |  |  |  | llm (0.6) | pharmaceutics-12-01049-t003:row16:col1 |
| Vss (L/kg) | `Q65` · Vss | 0.074 | L/kg | 0.00518 | m3 | l/kg | exact (1) | pharmaceutics-12-01049-t003:row21:col1 |
| Kp scalar | `Q410` · Kp | 0.7 |  |  |  |  | llm_confirmed (0.6) | pharmaceutics-12-01049-t003:row22:col1 |
| cyp2c9_isef | `Q900` · cyp2c9_isef | 0.3 |  |  |  |  |  | pharmaceutics-12-01049-t003:row36:col1 |
| Additional HLM liver CLint (μL/min/mg proein) | `Q3` · CLint | 7.88 | μL/min/mg proein |  |  | µl/(min·mg·proein) | llm_confirmed (0.6) | pharmaceutics-12-01049-t003:row41:col1, pharmaceutics-12-01049-t003:row41:col2 |
| Clrenal (L/h) | `Q26` · CLR | 0.066 | L/h | 1.833e-08 | m3/s | l/h | llm (0.6) | pharmaceutics-12-01049-t003:row42:col1 |
| theta_q66_cyp2c9 | `Q900` · theta_q66_cyp2c9 | 15.79 |  |  |  |  |  | pharmaceutics-12-01049-t003:row26:col1, pharmaceutics-12-01049-t003:row26:col2 |
| theta_km_cyp2c9 | `Q900` · theta_km_cyp2c9 | 8.756 |  |  |  |  |  | pharmaceutics-12-01049-t003:row27:col1, pharmaceutics-12-01049-t003:row27:col2 |
| theta_q66_cyp2c9 | `Q900` · theta_q66_cyp2c9 | 11.53 |  |  |  |  |  | pharmaceutics-12-01049-t003:row28:col1, pharmaceutics-12-01049-t003:row28:col2 |
| theta_km_cyp2c9 | `Q900` · theta_km_cyp2c9 | 8.756 |  |  |  |  |  | pharmaceutics-12-01049-t003:row29:col1, pharmaceutics-12-01049-t003:row29:col2 |
| theta_q66_cyp2c9 | `Q900` · theta_q66_cyp2c9 | 9.55 |  |  |  |  |  | pharmaceutics-12-01049-t003:row30:col1, pharmaceutics-12-01049-t003:row30:col2 |
| theta_km_cyp2c9 | `Q900` · theta_km_cyp2c9 | 8.756 |  |  |  |  |  | pharmaceutics-12-01049-t003:row31:col1, pharmaceutics-12-01049-t003:row31:col2 |
| theta_q66_cyp2c9 | `Q900` · theta_q66_cyp2c9 | 10.04 |  |  |  |  |  | pharmaceutics-12-01049-t003:row32:col1, pharmaceutics-12-01049-t003:row32:col2 |
| theta_km_cyp2c9 | `Q900` · theta_km_cyp2c9 | 10.39 |  |  |  |  |  | pharmaceutics-12-01049-t003:row33:col1, pharmaceutics-12-01049-t003:row33:col2 |
| theta_q66_cyp2c9 | `Q900` · theta_q66_cyp2c9 | 8.901 |  |  |  |  |  | pharmaceutics-12-01049-t003:row34:col1, pharmaceutics-12-01049-t003:row34:col2 |
| theta_km_cyp2c9 | `Q900` · theta_km_cyp2c9 | 23.25 |  |  |  |  |  | pharmaceutics-12-01049-t003:row35:col1, pharmaceutics-12-01049-t003:row35:col2 |
| theta_q66_ugt2b7 | `Q900` · theta_q66_ugt2b7 | 119.7 |  |  |  |  |  | pharmaceutics-12-01049-t003:row37:col1 |
| theta_km_ugt2b7 | `Q900` · theta_km_ugt2b7 | 50.21 |  |  |  |  |  | pharmaceutics-12-01049-t003:row38:col1 |
| theta_q66_ugt1a9 | `Q900` · theta_q66_ugt1a9 | 3.286 |  |  |  |  |  | pharmaceutics-12-01049-t003:row39:col1 |
| theta_km_ugt1a9 | `Q900` · theta_km_ugt1a9 | 182.2 |  |  |  |  |  | pharmaceutics-12-01049-t003:row40:col1 |
| predictions of CL/F | `Q27` · CL/F | 74 | % |  |  | % | boundary (0.8) | Loisios-Konstantinidis_2020_2:results_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'reference/comments' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'logPo:w' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-12-01049-t003:row4:col1'])
- dropped unlinked row (NIL): 'pKa' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-12-01049-t003:row5:col1'])
- dropped unlinked row (NIL): 'Blood/plasma ratio' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-12-01049-t003:row6:col1'])
- dropped unlinked row (NIL): 'Papp, Caco-2 (×10−6 cm/s)' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-12-01049-t003:row10:col1'])
- dropped unlinked row (NIL): 'Papp, Caco-2, ref (×10−6 cm/s)' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-12-01049-t003:row11:col1', 'pharmaceutics-12-01049-t003:row12:col1'])
- dropped unlinked row (NIL): 'Peff, human (×10−4 cm/s)' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-12-01049-t003:row13:col1'])
- dropped unlinked row (NIL): 'S0 (mg/mL)' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-12-01049-t003:row15:col1'])
- dropped duplicate Q1 ('logKm:w ion', value '2.46') — already have one for this compound
- dropped unlinked row (NIL): 'Fox' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-12-01049-t003:row24:col1'])
- covariate level 'CYP2C9-ISEF' → Q900:cyp2c9_isef = 0.3 (linear_fractional on the model)
- unit_dimension_unknown: 'μL/min/mg proein' (CLint)
- dropped unlinked row (NIL): 'keo (h−1) (%CV)' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-12-01049-t003:row45:col1', 'pharmaceutics-12-01049-t003:row47:col1'])
- dropped PD-category row 'IC50 (mg/L)' → Q322 (IC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['pharmaceutics-12-01049-t003:row46:col1', 'pharmaceutics-12-01049-t003:row48:col1'])
- covariate effect for Q66 has no base parameter row (kept as unattached equation-variable)
- salvaged Q27 ('predictions of CL/F'=74) from results prose — parameter table was unreadable
- implicit units: 'logKm:w neutral' — the LLM proposed 'L', whose dimension does not fit Q1; left unset
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=flurbiprofen
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- unparsed cell pharmaceutics-12-01049-t003:row4:col2 = '[54,55]'
- unparsed cell pharmaceutics-12-01049-t003:row5:col2 = 'Updated from in vitro solubility data (see Table 4 and Section 3.2)'
- unparsed cell pharmaceutics-12-01049-t003:row6:col2 = '[56]'
- unparsed cell pharmaceutics-12-01049-t003:row7:col2 = '[5,56,57,58,59]'
- unparsed cell pharmaceutics-12-01049-t003:row10:col2 = 'Measured value [60]'
- unparsed cell pharmaceutics-12-01049-t003:row11:col2 = 'Negative calibrator (Atenolol) value [60]'
- unparsed cell pharmaceutics-12-01049-t003:row12:col2 = 'Positive calibrator (Verapamil) value [60]'
- unparsed cell pharmaceutics-12-01049-t003:row15:col2 = 'In vitro data (see Table 4 and Section 3.1)'
- unparsed cell pharmaceutics-12-01049-t003:row16:col2 = 'Estimated from in vitro data (see Table 5 and Section 2.6 and Section 3.2)'
- unparsed cell pharmaceutics-12-01049-t003:row17:col2 = 'Estimated from in vitro data (see Table 5 and Section 2.6 and Section 3.2)'
- unparsed cell pharmaceutics-12-01049-t003:row21:col2 = 'Predicted by Method 2'
- unparsed cell pharmaceutics-12-01049-t003:row24:col2 = '[4]'
- unparsed cell pharmaceutics-12-01049-t003:row37:col2 = 'Recombinant UGT [62]'
- unparsed cell pharmaceutics-12-01049-t003:row38:col2 = 'Recombinant UGT [62]'
- unparsed cell pharmaceutics-12-01049-t003:row39:col2 = 'Recombinant UGT [62]'
- unparsed cell pharmaceutics-12-01049-t003:row40:col2 = 'Recombinant UGT [62]'
- unparsed cell pharmaceutics-12-01049-t003:row42:col2 = '[4]'
- LLM selected parameter table(s) 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.783 (18/23 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[adequacy of cl/f prediction]` |  | 74 | only_one_extracted |
| `gpt-oss-120b` | `parameters[blood/plasma ratio]` |  | 0.55 | only_one_extracted |
| `gpt-oss-120b` | `parameters[fox]` |  | 0.71 | only_one_extracted |
| `gpt-oss-120b` | `parameters[kp scalar]` | 0.7 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[predictions of cl/f]` | 74 |  | only_one_extracted |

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
| C2_reference | pass |  |  |  |
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['pharmaceutics-12-01049-t003:row42:col1'] |
| C5_dimension_Q374 | pass | [mass] / [substance] |  | ['pharmaceutics-12-01049-t003:row3:col1'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['pharmaceutics-12-01049-t003:row21:col1'] |
| C5_unit_missing_Q1 | fail | [mass] / [length] ** 3 |  | ['pharmaceutics-12-01049-t003:row16:col1'] |
| C5_unit_missing_Q27 | fail | [length] ** 3 / [time] | % | ['Loisios-Konstantinidis_2020_2:results_prose'] |
| C5_unit_missing_Q3 | fail | [length] ** 3 / [time] / [mass] | μL/min/mg proein | ['pharmaceutics-12-01049-t003:row41:col1', 'pharmaceutics-12-01049-t003:row41:col2'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q65 | pass | volume within physiological range | 5.18 L | ['pharmaceutics-12-01049-t003:row21:col1'] |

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
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bflurbiprofen%5D%20Flurbiprofen_LoisiosKonstantinidis2020v2_reference&amp;body=Drug%3A%20flurbiprofen%0ARecord%3A%20Flurbiprofen_LoisiosKonstantinidis2020v2_reference%0APaper%3A%20Loisios-Konstantinidis_2020_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_flurbiprofen%2FFlurbiprofen_LoisiosKonstantinidis2020v2_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 14:37 UTC</sub>
