<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;efavirenz&quot;,&quot;href&quot;:&quot;drugs/drug_efavirenz/&quot;},{&quot;label&quot;:&quot;Habtewold_2015_ACoP \u00b7 PGx CYP2B6&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Efavirenz_Dumond2017_nlmixr2lib&quot;,&quot;label&quot;:&quot;Dumond_2017_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_efavirenz/Efavirenz_Dumond2017_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Efavirenz_Hirt2009_nlmixr2lib&quot;,&quot;label&quot;:&quot;Hirt_2009_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_efavirenz/Efavirenz_Hirt2009_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Efavirenz_Luo2016_nlmixr2lib&quot;,&quot;label&quot;:&quot;Luo_2016_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_efavirenz/Efavirenz_Luo2016_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Efavirenz_Cruz2014_reference&quot;,&quot;label&quot;:&quot;Cruz_2014_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_efavirenz/Efavirenz_Cruz2014_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Efavirenz_Csajka2002_reference&quot;,&quot;label&quot;:&quot;Csajka_2002_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_efavirenz/Efavirenz_Csajka2002_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>
<div class="pk-tab-mark" data-tab="Information"></div>

# CYP2B6 — PGx  <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

- **what it is:** qualitative — Gene–drug association without a quantitative parameter effect.
- **source:** this paper, `Habtewold_2015_ACoP`
- **gene:** CYP2B6
- **mechanism:** metabolism — the gene's enzyme clears the drug
- **applies to:** pharmacokinetics (exposure)
- **parameter it changes:** CL/F (`Q27`)
- **effect (θ per phenotype, categorical_fractional):** CYP2B6*1/*1=&gt;{   "PGx": [     {       "gene": "CYP2B6",       "mechanism": "metabolism",       "affect": "CL/F",       "reference_category": "CYP2B6*1/*1",       "phenotype_system": "gene",       "form": "categorical_fractional",       "effects": [         {           "category": "CYP2B6*1/*1",           "value": "18 L/h"         },         {           "category": "CYP2B6*1/*6",           "value": "14 L/h"         },         {           "category": "CYP2B6*6/*6",           "value": "8.7 L/h"         }       ]     }   ] }, CYP2B6*1/*6=&gt;{   "PGx": [     {       "gene": "CYP2B6",       "mechanism": "metabolism",       "affect": "CL/F",       "reference_category": "CYP2B6*1/*1",       "phenotype_system": "gene",       "form": "categorical_fractional",       "effects": [         {           "category": "CYP2B6*1/*1",           "value": "18 L/h"         },         {           "category": "CYP2B6*1/*6",           "value": "14 L/h"         },         {           "category": "CYP2B6*6/*6",           "value": "8.7 L/h"         }       ]     }   ] }, CYP2B6*6/*6=&gt;{   "PGx": [     {       "gene": "CYP2B6",       "mechanism": "metabolism",       "affect": "CL/F",       "reference_category": "CYP2B6*1/*1",       "phenotype_system": "gene",       "form": "categorical_fractional",       "effects": [         {           "category": "CYP2B6*1/*1",           "value": "18 L/h"         },         {           "category": "CYP2B6*1/*6",           "value": "14 L/h"         },         {           "category": "CYP2B6*6/*6",           "value": "8.7 L/h"         }       ]     }   ] }
- **study type:** parameter_effect

## Citation
Habtewold et al., Pharmacogenetic-Based Pharmacokinetic M… (2015)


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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Befavirenz%5D%20pgx_Habtewold_2015_ACoP_CYP2B6_Q27&amp;body=Drug%3A%20efavirenz%0ARecord%3A%20pgx_Habtewold_2015_ACoP_CYP2B6_Q27%0APaper%3A%20Habtewold_2015_ACoP%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_efavirenz%2Fpgx_Habtewold_2015_ACoP_CYP2B6_Q27%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>← back to [efavirenz](drugs/drug_efavirenz/)</sub>
