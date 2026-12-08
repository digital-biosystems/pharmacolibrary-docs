<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Pyrimethanil&quot;}]"></div>

# Pyrimethanil

- **generic name:** Pyrimethanil
- **T3DB:** [T3D4532](http://www.t3db.ca/toxins/T3D4532) · **PubChem:** [CID 91650](https://pubchem.ncbi.nlm.nih.gov/compound/91650)

## About

Pyrimethanil is a fungicide used on grape vines.

- **Category:** Pesticide, Food Toxin, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4532">T3DB T3D4532</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 53112-28-0</small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Data from bacteria, fungi or plants, not measured in people (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 1.00).">other organism</span> | [Cesnik_2008_Pyrimethanil](drugs/toxin_pyrimethanil/pd_Cesnik_2008_Pyrimethanil.md) | Pyrimethanil residue level in wine grapes ← Pyrimethanil · direct linear effect | — | Cesnik HB et al., Pesticide residues in grapes from viney…, Food additives & contaminan… (2008) | [10.1080/02652030701558490](https://doi.org/10.1080/02652030701558490) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span> | [Staal_2018_M_PQ](drugs/toxin_pyrimethanil/pd_Staal_2018_M_PQ.md) | M–PQ angle ← pyrimethanil · direct Emax (saturable) effect | — | Staal YCM et al., Head skeleton malformations in zebrafis…, Archives of toxicology (2018) | [10.1007/s00204-018-2320-y](https://doi.org/10.1007/s00204-018-2320-y) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **FLG** | `Q19` · AUCt | unknown | [Rietz_2021](drugs/toxin_pyrimethanil/pgx_Rietz_2021_FLG_Q19.md) | Rietz Liljedahl E et al., Filaggrin Polymorphisms and the Uptake…, Environmental health perspe… (2021) | [10.1289/EHP7310](https://doi.org/10.1289/EHP7310) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=pyrimethanil).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: FLG (unknown).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 21:43 | 19:25 | 0/0/0 | 2/0/0 | 0/0/1 | 488,737/15,372 | einfracz / qwen3.8-27b | 22 | 5/17 | 22/0 | 0 |

## Coverage

- **PubMed hits:** 80 matched, 79 returned
- **screened:** 6  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Chan-Cheng_2020.pdf` | Chan-Cheng M et al., Ecotoxicological test based on inhibiti…, Ecotoxicology and environme… (2020) | pd | 4 | [10.1016/j.ecoenv.2020.110419](https://doi.org/10.1016/j.ecoenv.2020.110419) | [32182526](https://www.ncbi.nlm.nih.gov/pubmed/32182526) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-06 21:41 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Akūlova_2026 | irrelevant | 0 | 0 | The study is an exposure association study reporting detection frequencies of pesticide metabolites in urine and does not provide any quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants) for pyrimethanil. |
| popPK | Ayoob_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of FM 1-43 FX, not pyrimethanil. |
| popPK | Ayoob_2019 | irrelevant | 0 | 0 | The paper evaluates fluorescent tracers (FITC-dextran, Qtracker, etc.) in guinea pigs and does not report kinetic parameters for pyrimethanil. |
| popPK | Bas_2016 | irrelevant | 0 | 0 | The paper studies dexamethasone in guinea pigs and contains no data or mention of pyrimethanil. |
| popPK | Bitar_2019 | irrelevant | 0 | 0 | The paper focuses on the synthesis of molecularly imprinted polymers for the analytical extraction of iprodione in wine, and pyrimethanil is listed only as a competing compound in selectivity tests, containing no toxicokinetic data. |
| popPK | Bledsoe_1981 | irrelevant | 0 | 0 | The paper investigates the effects of kainic acid on cochlear potentials in guinea pigs and does not contain any data or parameters for pyrimethanil. |
| popPK | Bobbin_2005 | irrelevant | 0 | 0 | The paper investigates the effect of ATP-gamma-S on cochlear mechanics in guinea pigs and contains no data regarding pyrimethanil or its toxicokinetics. |
| popPK | Boinis_2026 | irrelevant | 0 | 0 | The paper is an analytical method validation study for detecting organic micropollutants (including pyrimethanil) in invertebrates, reporting no toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Brucker_2021 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Cesnik_2008 | irrelevant | 0 | 0 | The paper is a pesticide residue monitoring study in grapes and does not report any toxicokinetic parameters for pyrimethanil. |
| popPK | Chan-Cheng_2020 | irrelevant | 0 | 0 | The paper reports EC50 values for laccase inhibition (a toxicodynamic endpoint) and degradation rates, but does not provide any quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for pyrimethanil in a biological system. |
| popPK | Chen_2018 | irrelevant | 0 | 0 | Pyrimethanil is used solely as a commercial pesticide comparator in fungicidal activity assays, and the paper reports no toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for the substance. |
| popPK | Drescher_2000 | irrelevant | 0 | 0 | The paper is about immunohistochemistry of adenylyl cyclase isoforms in the rat cochlea and does not mention pyrimethanil or any toxicokinetic parameters. |
| popPK | Grzybowski_2023 | irrelevant | 0 | 0 | The paper focuses on anatomical modeling of the guinea pig cochlea and does not contain any toxicokinetic data for pyrimethanil. |
| popPK | Hahn_2006 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of dexamethasone and fluorescein in guinea pigs, with no mention of pyrimethanil. |
| popPK | Hara_1993 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of furosemide in guinea pigs, and pyrimethanil is not mentioned or studied. |
| popPK | Hellberg_2013 | irrelevant | 0 | 0 | The paper studies cisplatin pharmacokinetics in guinea pigs and does not involve pyrimethanil. |
| popPK | Hou_2005 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of dexamethasone, not pyrimethanil. |
| popPK | Huber_2024 | irrelevant | 0 | 0 | The paper is an exposure screening study reporting detection frequencies and associations with diet, containing no quantitative toxicokinetic parameters for pyrimethanil. |
| popPK | Jäger_1997 | irrelevant | 0 | 0 | The paper studies the effects of tetracaine on the guinea pig cochlea and does not mention or provide kinetic parameters for pyrimethanil. |
| popPK | Järlebark_2000 | irrelevant | 0 | 0 | The paper is an immunohistochemical study of P2X(2) receptors in the rat cochlea and contains no toxicokinetic data for pyrimethanil. |
| popPK | Keysendal_2026 | relevant | 10 | 4 | The paper reports a population toxicokinetic model for pyrimethanil in humans, deriving absorption rate constants and lag times from urinary excretion data, although the specific numeric parameter estimates are likely in figures or tables not fully detailed in the text snippet. |
| popPK | Lafon_2020 | irrelevant | 0 | 0 | The paper is a mechanistic study on Alzheimer's disease pathology (A-beta aggregation and clearance) and does not report any toxicokinetic parameters for pyrimethanil. |
| popPK | Lehner_2023 | irrelevant | 0 | 0 | The paper focuses on triamcinolone and dexamethasone delivery systems, and does not mention pyrimethanil. |
| popPK | Liebau_2019 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of dexamethasone in guinea pigs, not pyrimethanil. |
| PGx | Liebau_2026 | not_relevant | 0 | 0 | The paper investigates the pharmacokinetics of dexamethasone in cochlear implants and does not contain information on pyrimethanil or pharmacogenomics. |
| popPK | Liu_2010 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for dexamethasone, not pyrimethanil. |
| popPK | Liu_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dexamethasone in guinea pigs, not pyrimethanil. |
| popPK | Liu_2016 | irrelevant | 0 | 0 | The paper reports fungicidal activity (EC50, control efficiency) of pyrimethanil against the fungus Botrytis cinerea, not toxicokinetic parameters (absorption, distribution, metabolism, excretion) in humans or animals. |
| popPK | Liu_2016_2 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of dexamethasone, not pyrimethanil. |
| popPK | Lorenzin_2007 | irrelevant | 0 | 0 | The paper reports pesticide residue levels in food and dietary intake estimation, containing no toxicokinetic parameters for pyrimethanil. |
| popPK | Lozowicka_2015 | irrelevant | 0 | 0 | The paper is an exposure study reporting pesticide residue concentrations in food samples, not toxicokinetic parameters for pyrimethanil in humans or animals. |
| popPK | Luo_2025 | irrelevant | 0 | 0 | The paper is a study on the antifungal activity of quinoline derivatives, using pyrimethanil only as a reference compound for potency comparison (EC50) with no toxicokinetic parameters reported. |
| popPK | Maass_1984 | irrelevant | 0 | 0 | The paper studies hydrogen clearance in cats and does not mention pyrimethanil or report any kinetic parameters for it. |
| popPK | Maass_1988 | irrelevant | 0 | 0 | The paper studies piracetam, not pyrimethanil, and contains no kinetic data for the target substance. |
| popPK | Manrique-Huarte_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of FITC-Dextran, not pyrimethanil. |
| popPK | Martini_2010 | irrelevant | 0 | 0 | The study investigates in vitro binding affinity (Kd) between pyrimethanil and BSA, not in vivo toxicokinetic parameters (e.g., half-life, clearance) for the substance itself. |
| popPK | Medjakovic_2014 | irrelevant | 0 | 0 | The paper reports receptor binding affinities (EC50) for endocrine disruption, which are toxicodynamic parameters, not toxicokinetic parameters (half-life, clearance, etc.). |
| popPK | Montalban_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for alemtuzumab, not pyrimethanil. |
| popPK | Moudgalya_2019 | irrelevant | 0 | 0 | The paper describes a pharmacokinetic modeling method for the cochlea using contrast agents, but contains no data or parameters for pyrimethanil. |
| popPK | Mynatt_2006 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of trimethylphenylammonium (TMPA) as an ionic marker in guinea pigs, not pyrimethanil. |
| popPK | Norén_2020 | irrelevant | 0 | 0 | The paper is a biomonitoring study reporting urinary concentrations and temporal trends of the pyrimethanil metabolite (OH-PYM) in a population, containing no quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants). |
| popPK | Olivier_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic data for dexamethasone, not pyrimethanil. |
| popPK | Orton_2011 | irrelevant | 0 | 0 | The paper reports in vitro androgen receptor antagonist activity (IC20) for pyrimethanil, not toxicokinetic parameters. |
| popPK | Pan_2024 | irrelevant | 0 | 0 | The paper is a pesticide discovery study reporting EC50 values and inhibition rates for antifungal and antiviral activity, containing no toxicokinetic parameters (half-life, clearance, etc.) for pyrimethanil. |
| popPK | Pararas_2011 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of DNQX in guinea pig inner ear fluid, not pyrimethanil. |
| PGx | Quartermain_2026 | not_relevant | 0 | 0 | The study is an in vitro method validation for CYP induction using pyrimethanil as a test chemical, not a pharmacogenomic study in humans assessing the impact of genetic variation on drug PK/PD parameters. |
| popPK | Rask-Andersen_2006 | irrelevant | 0 | 0 | The paper describes anatomical communication routes in the human cochlea and does not report any quantitative toxicokinetic parameters for pyrimethanil. |
| popPK | Richardson_2004 | irrelevant | 0 | 0 | The paper studies neurotrophin-3 in guinea pigs and contains no data or parameters for pyrimethanil. |
| popPK | Richardson_2019 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for neurotrophin-3, not pyrimethanil. |
| popPK | Rietz_2021 | relevant | 9 | 3 | The paper reports quantitative toxicokinetic parameters (AUC, lag time, absorption rate constant) for pyrimethanil in humans, but specific numeric values for the rate constants are not clearly legible in the provided text snippet, with detailed data likely residing in Table 2 or supplementary figures. |
| popPK | Salt_1991 | irrelevant | 0 | 0 | The paper studies the tracer TMPA (trimethylphenylammonium) in guinea pigs, not pyrimethanil. |
| popPK | Salt_1993 | irrelevant | 0 | 0 | The paper studies potassium ion transport in guinea pig cochleae and does not contain any data for pyrimethanil. |
| popPK | Salt_2001 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of trimethylphenylammonium (TMPA) in guinea pig cochlear fluids and does not contain data for pyrimethanil. |
| popPK | Salt_2007 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of trimethylphenylammonium (TMPA) in the cochlea, and pyrimethanil is not the subject substance or mentioned. |
| popPK | Salt_2012 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for dexamethasone, TMPA, and fluorescein in guinea pigs, but does not mention or provide data for pyrimethanil. |
| popPK | Salt_2012_2 | irrelevant | 0 | 0 | The paper studies the kinetics of trimethylphenylammonium (TMPA) in guinea pigs, not pyrimethanil. |
| popPK | Salt_2016 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of gentamicin in guinea pigs, not pyrimethanil. |
| popPK | Salt_2017 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of FITC-dextran in guinea pigs, not pyrimethanil. |
| popPK | Scholze_2020 | relevant | 9 | 3 | The paper presents a PBPK model for pyrimethanil in rats and uses specific kinetic parameters (log Kow, plasma binding) to predict it is inactive, but the specific numeric values for these parameters are in Tables 1 or S1/S2 which are not fully provided in the evidence. |
| popPK | Schurzig_2021 | irrelevant | 0 | 0 | The paper describes physical models of the human cochlea for drug delivery simulation and does not contain any data or parameters for pyrimethanil. |
| popPK | Staal_2018 | irrelevant | 0 | 0 | The paper reports toxicodynamic data (morphological effects and benchmark concentrations) for pyrimethanil in zebrafish, but contains no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Velki_2019 | irrelevant | 1 | 0 | The paper reports acute toxicity (LC50) and gene expression data for pyrimethanil in earthworms, but contains no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Wang_2009 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of methylprednisolone in guinea pigs, not pyrimethanil. |
| popPK | Wang_2016 | irrelevant | 0 | 0 | The paper studies cochlear fluid mechanics in gerbils and does not mention pyrimethanil or report any toxicokinetic parameters. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The paper reports environmental dissipation half-lives in strawberries, not biological toxicokinetic parameters in humans or animals. |
| popPK | Yang_2008 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for dexamethasone and methylprednisolone, not pyrimethanil. |
| popPK | Zhang_2005 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for methylprednisolone, not pyrimethanil. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper is an environmental fate/bioaccumulation study in rubber trees, not a toxicokinetic study in humans or animals, and contains no kinetic parameters (half-lives, rate constants, clearance, etc.) for pyrimethanil. |
| popPK | Zhang_2025_2 | irrelevant | 0 | 0 | The paper focuses on the antifungal activity and mode of action of novel compounds, using pyrimethanil only as a comparator for potency (EC50) and efficacy, with no toxicokinetic parameters reported. |
| popPK | Zhou_2026 | irrelevant | 0 | 0 | The paper studies fungicide resistance in the fungus Botrytis cinerea, reporting MIC/EC50 values for antifungal activity, not toxicokinetic parameters (such as half-life, clearance, or tissue partitioning) for pyrimethanil in an animal or human host. |
| popPK | Zou_2003 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of gadolinium in guinea pigs, not pyrimethanil. |
| popPK | van_2011 | irrelevant | 0 | 0 | The paper is a clinical trial of azithromycin for malaria and does not contain any toxicokinetic data for pyrimethanil. |
| popPK | Łozowicka_2012 | irrelevant | 0 | 0 | The paper is a dietary risk assessment and residue survey, reporting only environmental residues and exposure estimates, not toxicokinetic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpyrimethanil%5D&amp;body=Drug%3A%20pyrimethanil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_pyrimethanil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
