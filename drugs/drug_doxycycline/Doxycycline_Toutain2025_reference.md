<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A01A&quot;,&quot;href&quot;:&quot;atc/A01A.md&quot;},{&quot;label&quot;:&quot;doxycycline&quot;,&quot;href&quot;:&quot;drugs/drug_doxycycline/&quot;},{&quot;label&quot;:&quot;Toutain_2025 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Doxycycline_Altan2024_reference&quot;,&quot;label&quot;:&quot;Altan_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_doxycycline/Doxycycline_Altan2024_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Doxycycline_Toutain2025_reference&quot;,&quot;label&quot;:&quot;Toutain_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_doxycycline/Doxycycline_Toutain2025_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Doxycycline_Mileva2021_reference&quot;,&quot;label&quot;:&quot;Mileva_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_doxycycline/Doxycycline_Mileva2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Doxycycline_Petkova2022_reference&quot;,&quot;label&quot;:&quot;Petkova_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_doxycycline/Doxycycline_Petkova2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Doxycycline_Thompson2019_reference&quot;,&quot;label&quot;:&quot;Thompson_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_doxycycline/Doxycycline_Thompson2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Zhang_2016_kill_rate&quot;,&quot;label&quot;:&quot;Zhang_2016 \u00b7 kill rate&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_doxycycline/pd_Zhang_2016_kill_rate.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Zhang_2019_kill_rate&quot;,&quot;label&quot;:&quot;Zhang_2019 \u00b7 kill rate&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_doxycycline/pd_Zhang_2019_kill_rate.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# doxycycline — `Doxycycline_Toutain2025_reference`

> ## <span class="pk-badge pk-badge--blue" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (pig), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">pig</span>

<div class="pk-model-meta" hidden drug="doxycycline" model-id="Doxycycline_Toutain2025_reference" status="simulated" stale="false" population="pigs" measured-compound="doxycycline" parameterization="mechanistic" topology="2C"></div>

## Citation
Toutain PL, Bousquet-Melou A, Ferran AA, Roques BB, Del Castillo JRE, Lees P et al. Pharmacokinetic-Pharmacodynamic Cutoff Values for Doxycycline in Pigs to Support the Establishment of Clinical Breakpoints for Antimicrobial Susceptibility Testing. Journal of veterinary pharmacology and therapeutics 48(4):300–317 (2025).
  ·  DOI: [10.1111/jvp.13511](https://doi.org/10.1111/jvp.13511)

## Population and dosing

**Population:** pigs · condition healthy and sick · age group mixed.

**Dosing:** 1400 mg, oral, multiple, every 24 h.

> **Species: pig.** This record comes from an animal study (pig), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).

## Model

**Structure:** 2-compartment, IV mammillary model — template `PK_2C`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted, plus 1 covariate effect.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

<figure class="pk-models-diagram"><img src="drugs/drug_doxycycline/Doxycycline_Toutain2025_reference/Doxycycline_Toutain2025_reference.svg" alt="Doxycycline_Toutain2025_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>

## Parameters
<div class="pk-prov-rows" hidden data-keys="v1_doxycycline v2_doxycycline v3_doxycycline cl_doxycycline q_doxycycline mat_doxycycline theta_q88_category_doxycycline"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| Vc | V1 | 0.192 | L/kg |  | 107.8 (None% RSE) |
| V2 | V2 | 0.595 | L/kg |  | 63.4 (None% RSE) |
| V3 | V3 | 0.536 | L/kg |  | 47.5 (None% RSE) |
| Clearance | CL | 0.259 | L/kg/h |  | 27.1 (None% RSE) |
| Cld2 | Q | 1.179 | L/kg/h |  | 80.0 (None% RSE) |
| MAT_FEED_TLS | MAT | 13.89 | h | 6.54 |  |
| theta_q88_category | theta_q88_category | 38.6 |  | 3.81 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_doxycycline/Doxycycline_Toutain2025_reference/Doxycycline_Toutain2025_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--blue" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Simulated</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.867). Primary extraction retained.">cross-check: partial</span> <span class="pk-badge pk-badge--species" title="Animal study (pig), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">pig</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Simulated; the covariate scenarios were not simulated (advisory).**

The base model was simulated, not the covariate effects the record defines.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of f_soltubing: this record has none, the second reading 0.258; it also differs on 1 more field. That field does not shape the model.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| Vc | `Q63` · V1 | 0.192 | L/kg | 0.01344 | m3 | L |  | exact (1) | jvp13511-tbl-0006:row2:col1 | 107.8 (None% RSE) |
| V2 | `Q64` · V2 | 0.595 | L/kg | 0.04165 | m3 | L |  | exact (1) | jvp13511-tbl-0006:row3:col1 | 63.4 (None% RSE) |
| V3 | `Q77` · V3 | 0.536 | L/kg | 0.03752 | m3 | L |  | exact (1) | jvp13511-tbl-0006:row4:col1 | 47.5 (None% RSE) |
| Clearance | `Q22` · CL | 0.259 | L/kg/h | 5.036e-06 | m3/s | L/h |  | exact (1) | jvp13511-tbl-0006:row5:col1 | 27.1 (None% RSE) |
| Cld2 | `Q30` · Q | 1.179 | L/kg/h | 2.293e-05 | m3/s | L/h |  | special_case (0.95) | jvp13511-tbl-0006:row6:col1 | 80.0 (None% RSE) |
| MAT_FEED_TLS | `Q73` · MAT | 13.89 | h | 5e+04 | s | h | 6.54 | llm (0.6) | jvp13511-tbl-0006:row16:col1, jvp13511-tbl-0006:row16:col3, jvp13511-tbl-0006:row16:col4, jvp13511-tbl-0006:row16:col5 |  |
| theta_q88_category | `Q900` · theta_q88_category | 38.6 |  |  |  |  | 3.81 |  | jvp13511-tbl-0006:row17:col1, jvp13511-tbl-0006:row17:col3, jvp13511-tbl-0006:row17:col4, jvp13511-tbl-0006:row17:col5 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'Vc' routed out of structural estimates ('BSV%')
- table section iiv: 'V2' routed out of structural estimates ('BSV%')
- table section iiv: 'V3' routed out of structural estimates ('BSV%')
- table section iiv: 'Clearance' routed out of structural estimates ('BSV%')
- table section iiv: 'Cld2' routed out of structural estimates ('BSV%')
- table section iiv: 'Cld3' routed out of structural estimates ('BSV%')
- table section iiv: 'KaOR_FEED_TLS' routed out of structural estimates ('BSV%')
- table section iiv: 'F_FEED_TLS' routed out of structural estimates ('BSV%')
- table section iiv: 'KaOR_FEED_OTHERS' routed out of structural estimates ('BSV%')
- table section iiv: 'F_FEED_OTHERS' routed out of structural estimates ('BSV%')
- table section iiv: 'KaOR_SOLTUBING' routed out of structural estimates ('BSV%')
- table section iiv: 'F_SOLTUBING' routed out of structural estimates ('BSV%')
- table section iiv: 'KaOR_SOL_DW' routed out of structural estimates ('BSV%')
- table section iiv: 'F_SOL_DW' routed out of structural estimates ('BSV%')
- column 'units' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- unit_dimension_unknown: 'Thetas fixed and OMEGA estimated' (CL)
- dropped unlinked row (NIL): 'Cld3' — extend the ontology if this is a real PK parameter (source ['jvp13511-tbl-0006:row7:col1'])
- dropped duplicate Q22 ('Cov BW Cl', value '0.299') — already have one for this compound
- dropped duplicate Q22 ('Cov BW Cl2', value '-0.224') — already have one for this compound
- dropped duplicate Q22 ('Cov BW Cl3', value '-0.544') — already have one for this compound
- unit_dimension_unknown: 'Thetas fixed and OMEGA estimated' (V3)
- dropped duplicate Q77 ('Cov BW V3', value '0.376') — already have one for this compound
- dropped unlinked row (NIL): 'CMultStdevOR_FEEDOTHERS' — extend the ontology if this is a real PK parameter (source ['jvp13511-tbl-0006:row12:col1', 'jvp13511-tbl-0006:row24:col1', 'jvp13511-tbl-0006:row24:col3', 'jvp13511-tbl-0006:row24:col4', 'jvp13511-tbl-0006:row24:col5'])
- dropped unlinked row (NIL): 'KaOR_FEED_TLS' — extend the ontology if this is a real PK parameter (source ['jvp13511-tbl-0006:row14:col1', 'jvp13511-tbl-0006:row14:col2', 'jvp13511-tbl-0006:row14:col3', 'jvp13511-tbl-0006:row14:col4', 'jvp13511-tbl-0006:row14:col5'])
- dropped unlinked row (NIL): 'F_FEED_TLS' — extend the ontology if this is a real PK parameter (source ['jvp13511-tbl-0006:row15:col1', 'jvp13511-tbl-0006:row15:col3', 'jvp13511-tbl-0006:row15:col4', 'jvp13511-tbl-0006:row15:col5'])
- unit_dimension_unknown: 'feed, field conditions' (MAT)
- dropped unlinked row (NIL): 'CMultStdevOR_FEEDTLS' — extend the ontology if this is a real PK parameter (source ['jvp13511-tbl-0006:row18:col1', 'jvp13511-tbl-0006:row18:col3', 'jvp13511-tbl-0006:row18:col4', 'jvp13511-tbl-0006:row18:col5'])
- dropped unlinked row (NIL): 'KaOR_FEED_OTHERS' — extend the ontology if this is a real PK parameter (source ['jvp13511-tbl-0006:row20:col1', 'jvp13511-tbl-0006:row20:col2', 'jvp13511-tbl-0006:row20:col3', 'jvp13511-tbl-0006:row20:col4', 'jvp13511-tbl-0006:row20:col5'])
- dropped unlinked row (NIL): 'F_FEED_OTHERS' — extend the ontology if this is a real PK parameter (source ['jvp13511-tbl-0006:row21:col1', 'jvp13511-tbl-0006:row21:col3', 'jvp13511-tbl-0006:row21:col4', 'jvp13511-tbl-0006:row21:col5'])
- unit_dimension_unknown: 'feed, laboratory conditions' (MAT)
- dropped duplicate Q73 ('MAT_FEED_OTHERS', value '6.95') — already have one for this compound
- dropped unlinked row (NIL): 'KaOR_SOLTUBING' — extend the ontology if this is a real PK parameter (source ['jvp13511-tbl-0006:row26:col1', 'jvp13511-tbl-0006:row26:col2', 'jvp13511-tbl-0006:row26:col3', 'jvp13511-tbl-0006:row26:col4', 'jvp13511-tbl-0006:row26:col5'])
- dropped unlinked row (NIL): 'F_SOLTUBING' — extend the ontology if this is a real PK parameter (source ['jvp13511-tbl-0006:row27:col1', 'jvp13511-tbl-0006:row27:col3', 'jvp13511-tbl-0006:row27:col4', 'jvp13511-tbl-0006:row27:col5'])
- dropped unlinked row (NIL): 'MAT_SOL_TUBING' — extend the ontology if this is a real PK parameter (source ['jvp13511-tbl-0006:row28:col1', 'jvp13511-tbl-0006:row28:col3', 'jvp13511-tbl-0006:row28:col4', 'jvp13511-tbl-0006:row28:col5'])
- dropped unlinked row (NIL): 'CMultStdevOR_SOL_TUBING' — extend the ontology if this is a real PK parameter (source ['jvp13511-tbl-0006:row30:col1', 'jvp13511-tbl-0006:row30:col3', 'jvp13511-tbl-0006:row30:col4', 'jvp13511-tbl-0006:row30:col5'])
- dropped unlinked row (NIL): 'KaOR_SOL_DW' — extend the ontology if this is a real PK parameter (source ['jvp13511-tbl-0006:row32:col1', 'jvp13511-tbl-0006:row32:col2', 'jvp13511-tbl-0006:row32:col3', 'jvp13511-tbl-0006:row32:col4', 'jvp13511-tbl-0006:row32:col5'])
- dropped unlinked row (NIL): 'F_SOL_DW' — extend the ontology if this is a real PK parameter (source ['jvp13511-tbl-0006:row33:col1', 'jvp13511-tbl-0006:row33:col3', 'jvp13511-tbl-0006:row33:col4', 'jvp13511-tbl-0006:row33:col5'])
- unit_dimension_unknown: 'drinking water, spontaneous intake' (MAT)
- dropped duplicate Q73 ('MAT_SOL_DW', value '1.45') — already have one for this compound
- dropped unlinked row (NIL): 'CMultStdevOR_SOL_DW' — extend the ontology if this is a real PK parameter (source ['jvp13511-tbl-0006:row36:col1', 'jvp13511-tbl-0006:row36:col3', 'jvp13511-tbl-0006:row36:col4', 'jvp13511-tbl-0006:row36:col5'])
- routed 'stdev0 IV' → Q312 (IIV) to iiv — variability estimate, not a structural parameter
- dropped unlinked row (NIL): 'stdev1 Trial TLS' — extend the ontology if this is a real PK parameter (source ['jvp13511-tbl-0006:row39:col1', 'jvp13511-tbl-0006:row39:col3', 'jvp13511-tbl-0006:row39:col4', 'jvp13511-tbl-0006:row39:col5'])
- dropped unlinked row (NIL): 'stdev2 trials FEED_OTHERS' — extend the ontology if this is a real PK parameter (source ['jvp13511-tbl-0006:row40:col1', 'jvp13511-tbl-0006:row40:col3', 'jvp13511-tbl-0006:row40:col4', 'jvp13511-tbl-0006:row40:col5'])
- dropped unlinked row (NIL): 'stdev3 trials Stomach tubing' — extend the ontology if this is a real PK parameter (source ['jvp13511-tbl-0006:row41:col1', 'jvp13511-tbl-0006:row41:col3', 'jvp13511-tbl-0006:row41:col4', 'jvp13511-tbl-0006:row41:col5'])
- dropped unlinked row (NIL): 'stdev4 Trials drinking water' — extend the ontology if this is a real PK parameter (source ['jvp13511-tbl-0006:row42:col1', 'jvp13511-tbl-0006:row42:col3', 'jvp13511-tbl-0006:row42:col4', 'jvp13511-tbl-0006:row42:col5'])
- covariate effect for Q88 has no base parameter row (kept as unattached equation-variable)
- dropped duplicate covariate effect 'category'/'' on Q88 — ambiguous identity (two shifts cannot share one category)
- implicit units: 'Vc' → L/kg (from the popPK convention: 'The paper states the plasma clearance for a typical 50 kg pig is 0.259 L/kg/h. The volume parameters (Vc, V2, V3) are sc')
- implicit units: 'V2' → L/kg (from the popPK convention: 'Consistent with Vc, this is a volume of distribution parameter scaled by body weight. The value 0.595 is consistent with')
- implicit units: 'V3' → L/kg (from the popPK convention: 'Consistent with Vc and V2, this is a volume of distribution parameter scaled by body weight. The value 0.536 is consiste')
- implicit units: 'Clearance' → L/kg/h (from the paper text: "The abstract explicitly states: 'The plasma clearance for a typical 50 kg BW pig was estimated to be 0.259 L/kg/h'.")
- implicit units: 'Cld2' → L/kg/h (from the popPK convention: 'Intercompartmental clearances (Q) are typically expressed in the same units as total clearance. Since the total clearanc')
- implicit units: 'MAT_FEED_TLS' → h (from the popPK convention: 'MAT (Mean Absorption Time) is a time parameter. The value 13.89 is consistent with hours, which is the standard unit for')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=doxycycline
- structure disagreement: deterministic 2C vs LLM 3C — review compartment count

**Extraction notes:**
- LLM selected parameter table(s) 6
- dropped sensitivity-analysis table(s) 4, 5 from the LLM selection — perturbations of a model, not a model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.867 (13/15 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[f_soltubing]` |  | 0.258 | only_one_extracted |
| `gpt-oss-120b` | `parameters[kaor_feed_tls]` |  | 0.072 | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['jvp13511-tbl-0006:row5:col1'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['jvp13511-tbl-0006:row6:col1'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['jvp13511-tbl-0006:row2:col1'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['jvp13511-tbl-0006:row3:col1'] |
| C5_dimension_Q73 | pass | [time] |  | ['jvp13511-tbl-0006:row16:col1', 'jvp13511-tbl-0006:row16:col3', 'jvp13511-tbl-0006:row16:col4', 'jvp13511-tbl-0006:row16:col5'] |
| C5_dimension_Q77 | pass | [length] ** 3 |  | ['jvp13511-tbl-0006:row4:col1'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.259 | ['jvp13511-tbl-0006:row5:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 18.1 L/h | ['jvp13511-tbl-0006:row5:col1'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 13.4 L | ['jvp13511-tbl-0006:row2:col1'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 41.6 L | ['jvp13511-tbl-0006:row3:col1'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_output_variable |  | pass | C_central (measured=doxycycline) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | pass |  | verdict partial; agreement 0.867 (13 of 15 compared fields agree, 2 extracted by one reader only); 1 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.867 | a second reader did not contradict the extraction |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_doxycycline/Doxycycline_Toutain2025_reference/Doxycycline_Toutain2025_reference_modelica.zip" download>Doxycycline_Toutain2025_reference_modelica.zip</a> <span class="pk-size">(5.2 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_doxycycline/Doxycycline_Toutain2025_reference/Doxycycline_Toutain2025_reference_fmi.zip" download>Doxycycline_Toutain2025_reference_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_2C.fmu" download>PK_2C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_doxycycline/Doxycycline_Toutain2025_reference/Doxycycline_Toutain2025_reference_matlab.zip" download>Doxycycline_Toutain2025_reference_matlab.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_doxycycline/Doxycycline_Toutain2025_reference/Doxycycline_Toutain2025_reference_matlab_simbio.zip" download>Doxycycline_Toutain2025_reference_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_doxycycline/Doxycycline_Toutain2025_reference/Doxycycline_Toutain2025_reference_sbml.zip" download>Doxycycline_Toutain2025_reference_sbml.zip</a> <span class="pk-size">(2.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_doxycycline/Doxycycline_Toutain2025_reference/Doxycycline_Toutain2025_reference_cellml.zip" download>Doxycycline_Toutain2025_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-11-29).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.4444 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0014 | kg |
| input | model | `Cl` | 5.036e-06 | m3/s |
| input | model | `VdPerKg` | 0.000192 | m3/kg |
| input | model | `VdpPerKg` | 0.000595 | m3/kg |
| input | model | `k12` | 2.293e-05 | m3/s |
| input | model | `k21` | 2.293e-05 | m3/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Toutain PL, Bousquet-Melou A, Ferran AA, Roques BB, Del Castillo JRE, Lees P et al. Pharmacokinetic-Pharmacodynamic Cutoff Values for Doxycycline in Pigs to Support the Establishment of Clinical Breakpoints for Antimicrobial Susceptibility Testing. Journal of veterinary pharmacology and therapeutics 48(4):300–317 (2025). [doi:10.1111/jvp.13511](https://doi.org/10.1111/jvp.13511)

**This record:** Pharmacolibrary, model `Doxycycline_Toutain2025_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_doxycycline/Doxycycline_Toutain2025_reference>

```bibtex
@misc{pharmacolibrary_DoxycyclineToutain2025reference,
  title  = {{Pharmacolibrary model Doxycycline_Toutain2025_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_doxycycline/Doxycycline_Toutain2025_reference},
  note   = {Parameters from doi:10.1111/jvp.13511},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 1400 mg infusion over 10 min, single dose. Dose in the paper: 1400 mg.

<dbs-fmusim paramsurl="drugs/drug_doxycycline/Doxycycline_Toutain2025_reference/Doxycycline_Toutain2025_reference_params.json" metaurl="assets/fmu/PK_2C.vr.json" wasmurl="assets/fmu/PK_2C.js" controlsurl="drugs/drug_doxycycline/Doxycycline_Toutain2025_reference/Doxycycline_Toutain2025_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C` · parameters `Doxycycline_Toutain2025_reference_params.json` · controls `Doxycycline_Toutain2025_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. [Report a problem with this record](https://github.com/pharmacolibrary/pharmacolibrary.github.io/issues/new?title=%5Bdoxycycline%5D%20Doxycycline_Toutain2025_reference&body=Drug%3A%20doxycycline%0ARecord%3A%20Doxycycline_Toutain2025_reference%0APaper%3A%20Toutain_2025%0APage%3A%20https%3A//pharmacolibrary.github.io/%23/drugs/drug_doxycycline/Doxycycline_Toutain2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A)</sub>  
<sub>Pharmacolibrary · extracted 2026-10-04 00:43 UTC</sub>
