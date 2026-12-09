<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06A&quot;,&quot;href&quot;:&quot;atc/N06A.md&quot;},{&quot;label&quot;:&quot;reboxetine&quot;}]"></div>

# reboxetine

- **generic name:** reboxetine
- **ATC codes:** `N06AX18`
- **DrugBank:** [DB00234](https://go.drugbank.com/drugs/DB00234) · **PubChem:** [CID 127151](https://pubchem.ncbi.nlm.nih.gov/compound/127151)
- **molar mass:** 313.397 g/mol (C19H23NO3) — DrugBank
- **groups:** approved, investigational, withdrawn

## About

Reboxetine is an antidepressant used to treat depression. It is taken by mouth in tablet form. The drug is no longer used because it was withdrawn.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q72506458](https://www.wikidata.org/wiki/Q72506458), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| reboxetine | parent | 313.397 | C19H23NO3 | DrugBank | [127151](https://pubchem.ncbi.nlm.nih.gov/compound/127151) | Benson_2010 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="in vitro" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 0.00).">in vitro</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states target, tracer, complex, reboxetine, c…</sub> | [Benson_2010_nlmixr2lib_apparent_qsp](drugs/drug_reboxetine/Reboxetine_Benson2010_nlmixr2lib_apparent_qsp.md) | — | nonlinear / manual (no model) | 0 | Benson N et al., Estimation of binding rate constants us…, British journal of pharmaco… (2010) | [10.1111/j.1476-5381.2010.00719.x](https://doi.org/10.1111/j.1476-5381.2010.00719.x) |
| <span class="pk-rf" hidden data-species="in vitro" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 0.00).">in vitro</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states target, tracer, complex, reboxetine_ss…</sub> | [↳ nlmixr2lib_qsp](drugs/drug_reboxetine/Reboxetine_Benson2010_nlmixr2lib_qsp.md) | — | nonlinear / manual (no model) | 0 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Arias_2013_Ca2_influx](drugs/drug_reboxetine/pd_Arias_2013_Ca2_influx.md) | (±)-epibatidine-induced Ca(2+) influx ← (-)-reboxetine · direct Emax (saturable) effect | — | Arias HR et al., (-)-Reboxetine inhibits muscle nicotini…, Neurochemistry international (2013) | [10.1016/j.neuint.2013.07.009](https://doi.org/10.1016/j.neuint.2013.07.009) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Witt_2023_FSCV_serotonin](drugs/drug_reboxetine/pd_Witt_2023_FSCV_serotonin.md) | evoked serotonin release ← reboxetine · inhibition effect | — | Witt CE et al., Serotonin is a common thread linking di…, Cell chemical biology (2023) | [10.1016/j.chembiol.2023.10.009](https://doi.org/10.1016/j.chembiol.2023.10.009) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Haenisch_2010_hPMAT_transport](drugs/drug_reboxetine/pd_Haenisch_2010_hPMAT_transport.md) | [3H]-MPP(+) transport by the human PMAT (hPMAT) ← reboxetine · inhibition effect | — | Haenisch B et al., Interaction of the human plasma membran…, Naunyn-Schmiedeberg's archi… (2010) | [10.1007/s00210-009-0479-8](https://doi.org/10.1007/s00210-009-0479-8) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=reboxetine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor | DrugBank actor |
| metabolism | brain | `CYP2D6` inhibitor | DrugBank actor |
| metabolism | liver | `CYP2D6` inhibitor, `CYP3A4` inhibitor/substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inhibitor/substrate | DrugBank actor |
| excretion | kidney | `ABCB1` inhibitor | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: SLC6A2 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 05:35 | 0:03 | 2/0/0 | 2/1/0 | 0/0/0 | 4,078/170 | einfracz / qwen3.8-27b | 13 | 4/9 | 13/0 | 0 |

## Coverage

- **PubMed hits:** 94 matched, 61 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_8 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Fossa_2012.pdf` | Fossa AA et al., Improved preclinical cardiovascular the…, Toxicology and applied phar… (2012) | pd | 5 | [10.1016/j.taap.2012.09.010](https://doi.org/10.1016/j.taap.2012.09.010) | [23000177](https://www.ncbi.nlm.nih.gov/pubmed/23000177) | metadata signals extractable PD data (exposure-response) |
| `Caccia_1998.pdf` | Caccia S, Metabolism of the newer antidepressants…, Clinical pharmacokinetics (1998) | pgx | 8 | [10.2165/00003088-199834040-00002](https://doi.org/10.2165/00003088-199834040-00002) | [9571301](https://www.ncbi.nlm.nih.gov/pubmed/9571301) | metadata signals extractable PGX data (CYP2C19, PK/PD-context) |
| `Fleishaker_2000.pdf` | Fleishaker JC, Clinical pharmacokinetics of reboxetine…, Clinical pharmacokinetics (2000) | pgx | 7 | [10.2165/00003088-200039060-00003](https://doi.org/10.2165/00003088-200039060-00003) | [11192474](https://www.ncbi.nlm.nih.gov/pubmed/11192474) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Italiano_2014.pdf` | Italiano D et al., Pharmacokinetic and pharmacodynamic int…, Expert opinion on drug meta… (2014) | pgx | 7 | [10.1517/17425255.2014.956081](https://doi.org/10.1517/17425255.2014.956081) | [25196459](https://www.ncbi.nlm.nih.gov/pubmed/25196459) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Spina_2003.pdf` | Spina E et al., Metabolic drug interactions with new ps…, Fundamental & clinical phar… (2003) | pgx | 7 | [10.1046/j.1472-8206.2003.00193.x](https://doi.org/10.1046/j.1472-8206.2003.00193.x) | [14703714](https://www.ncbi.nlm.nih.gov/pubmed/14703714) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Spina_2008.pdf` | Spina E et al., Clinically relevant pharmacokinetic dru…, Clinical therapeutics (2008) | pgx | 7 | [10.1016/s0149-2918(08)80047-1](https://doi.org/10.1016/s0149-2918(08)80047-1) | [18691982](https://www.ncbi.nlm.nih.gov/pubmed/18691982) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Spina_2012.pdf` | Spina E et al., Clinically significant drug interaction…, CNS drugs (2012) | pgx | 7 | [10.2165/11594710-000000000-00000](https://doi.org/10.2165/11594710-000000000-00000) | [22171584](https://www.ncbi.nlm.nih.gov/pubmed/22171584) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Avenoso_1999.pdf` | Avenoso A et al., No effect of the new antidepressant reb…, Therapeutic drug monitoring (1999) | pgx | 5 | [10.1097/00007691-199910000-00015](https://doi.org/10.1097/00007691-199910000-00015) | [10519458](https://www.ncbi.nlm.nih.gov/pubmed/10519458) | metadata signals extractable PGX data (CYP2D6) |

<sub>queue written 2026-11-24 05:35 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Arauz_2026 | irrelevant | 0 | 0 | The study is a pharmacodynamic assessment of fatigue and exercise performance, reporting no pharmacokinetic parameters such as clearance or volume of distribution for reboxetine. |
| PGx | Arauz_2026 | not_relevant | 0 | 0 | The paper studies the acute pharmacodynamic effects of reboxetine on exercise fatigue in a general healthy population, not the impact of genetic variants on its PK or PD. |
| popPK | Arenales_2026 | irrelevant | 0 | 0 | Reboxetine is only a pharmacological probe (8 mg single dose) in a cognitive/EEG study; no PK parameters (CL, V, ka, half-life) are reported anywhere in the evidence. |
| popPK | Arias_2013 | irrelevant | 0 | 0 | The paper describes in vitro/in silico mechanistic studies on receptor binding and inhibition, not pharmacokinetic disposition parameters. |
| PGx | Arias_2013 | not_relevant | 0 | 1 | The paper investigates the mechanism of reboxetine's interaction with muscle nicotinic acetylcholine receptors using cell-based and structural assays, not pharmacogenomics (genetic variation effect on PK/PD). |
| popPK | Avenoso_1999 | irrelevant | 0 | 0 | The study is a CYP2D6 enzyme inhibition assay using dextromethorphan as a probe, not a pharmacokinetic study of reboxetine disposition. |
| PGx | Avenoso_1999 | not_relevant | 0 | 0 | The study investigates the drug-drug interaction of reboxetine on CYP2D6 activity, not the effect of a gene variant or genotype on reboxetine's PK/PD parameters. |
| popPK | Baker_2002 | irrelevant | 1 | 0 | The paper is a review discussing stereochemistry and does not report original quantitative pharmacokinetic parameters for reboxetine. |
| PD | Baker_2002 | not_relevant | 1 | 0 | The paper is a review discussing the general relevance of chirality to drug development and mentions reboxetine only as an example of a chiral antidepressant, without providing specific numeric PD parameters or exposure-response data. |
| PGx | Baker_2002 | not_relevant | 0 | 0 | The paper is a review on the stereochemistry and chirality of antidepressants and antipsychotics, not on pharmacogenomic (gene variant) effects on PK or PD. |
| popPK | Benson_2010 | irrelevant | 0 | 0 | The study reports in vitro binding kinetics (kon, koff, Kd) to the human noradrenaline transporter, not pharmacokinetic disposition parameters (CL, V, ka, t1/2 of elimination) for reboxetine. |
| PD | Benson_2010 | not_relevant | 0 | 0 | The paper reports in vitro binding kinetics (Kd, kon, koff) to the hNET transporter, which are pharmacological binding parameters, not pharmacodynamic (exposure-response or dose-response) parameters describing a physiological or clinical effect. |
| PGx | Benson_2010 | not_relevant | 0 | 0 | The paper describes the in vitro binding kinetics of reboxetine enantiomers to hNET, not the effect of a human gene variant on the drug's PK or PD. |
| popPK | Blakely_2001 | irrelevant | 0 | 0 | The paper is a review perspective on the genetics of neurotransmitter transporters (NET/SERT) and mentions reboxetine only as a pharmacological example of a transporter antagonist, without reporting any pharmacokinetic parameters. |
| PGx | Blakely_2001 | not_relevant | 2 | 0 | The paper is a perspective review discussing the general role of NET and SERT genetics in peripheral physiology, but it does not report specific pharmacogenomic data on how gene variants affect PK/PD parameters of reboxetine. |
| popPK | Borowicz_2014 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic influence of reboxetine on antiepileptic drugs in a mouse electroshock model and does not report any pharmacokinetic parameters for reboxetine. |
| PD | Borowicz_2014 | not_relevant | 3 | 2 | The study reports qualitative dose-dependent effects (threshold changes) and confirms pharmacodynamic interactions via unchanged brain concentrations, but it does not provide numeric PD parameters (e.g., EC50, Emax) or a fitted concentration-effect curve. |
| PGx | Borowicz_2014 | not_relevant | 0 | 0 | The study investigates drug-drug interactions in mice and does not report any genetic or pharmacogenomic effects on reboxetine PK or PD parameters. |
| popPK | Caccia_1998 | irrelevant | 0 | 0 | The paper is a qualitative review of metabolism that explicitly states knowledge of reboxetine's disposition is minimal, and it does not contain any quantitative pharmacokinetic parameter values (CL, V, ka, etc.). |
| PGx | Caccia_1998 | not_relevant | 2 | 1 | The paper states that knowledge regarding the CYP isoenzymes involved in reboxetine metabolism is minimal and does not report any specific pharmacogenomic effects or quantitative data for reboxetine. |
| popPK | Cheng_2020 | irrelevant | 0 | 0 | The paper is a meta-analysis of antidepressant efficacy (clinical outcomes) and does not report any pharmacokinetic parameters for reboxetine. |
| PD | Cheng_2020 | not_relevant | 2 | 1 | The paper is a meta-analysis that explicitly states no significant dose-response relationship was observed for the antidepressants, and it does not provide specific numeric PD parameters (like Emax or EC50) for reboxetine. |
| PGx | Cheng_2020 | not_relevant | 0 | 0 | The study is a meta-analysis of clinical trial efficacy factors (setting, dose) and does not report pharmacogenomic effects on PK/PD parameters for reboxetine. |
| popPK | DeVane_1998 | irrelevant | 0 | 0 | This is a pharmacological review discussing mechanisms and general properties, not a primary study reporting specific quantitative PK parameters for reboxetine. |
| PD | DeVane_1998 | not_relevant | 1 | 0 | The text is a qualitative review summarizing pharmacological characteristics and does not provide specific numeric PD parameters or exposure-response data for reboxetine. |
| PGx | DeVane_1998 | not_relevant | 0 | 0 | The paper is a general pharmacology review of antidepressants and does not report any pharmacogenomic effects (gene variants altering PK/PD) for reboxetine or any other drug. |
| PGx | De_2012 | not_relevant | 0 | 0 | Review of ADHD drug therapy; no gene variant effect on reboxetine PK/PD reported. |
| popPK | Di_2017 | irrelevant | 0 | 0 | This is a review article focused on the pharmacodynamics of alpha-2 adrenoceptors for neuropathic pain, where reboxetine is mentioned only as a mechanism of action example, not as a subject of pharmacokinetic study. |
| PD | Di_2017 | not_relevant | 1 | 0 | The text is a review article focusing on the mechanism of action of alpha-2 adrenoceptor modulators for neuropathic pain and does not report any specific pharmacokinetic or pharmacodynamic data, models, or numeric parameters for reboxetine. |
| PGx | Di_2017 | not_relevant | 0 | 0 | The paper is a review on alpha-2 adrenoceptor modulation for neuropathic pain and does not report any pharmacogenomic effects on reboxetine PK or PD parameters. |
| popPK | Dostert_1997 | irrelevant | 2 | 0 | The paper is a review summarizing general characteristics and lacks specific quantitative disposition parameters (CL, V, Q) required for population-PK modeling. |
| PD | Dostert_1997 | not_relevant | 1 | 0 | The text is a review of pharmacokinetics and metabolism that only qualitatively mentions pharmacodynamic properties (potency, receptor affinity) without providing any numeric PD parameters or exposure-response data. |
| PGx | Dostert_1997 | not_relevant | 0 | 0 | The paper is a general pharmacokinetic review that does not discuss genetic variants or pharmacogenomic effects on reboxetine's PK or PD. |
| PD | Eisensamer_2005 | not_relevant | 2 | 0 | The paper investigates the mechanism of noncompetitive inhibition via lipid raft enrichment and reports qualitative associations between drug concentration in membrane fractions and inhibitory potency, but it does not provide numeric PD parameters (e.g., IC50, Emax) or a quantitative concentration-effect curve for reboxetine. |
| popPK | Fleishaker_2000 | irrelevant | 0 | 0 | no_text gate: only 132 chars of text extracted (&lt; 400) |
| PGx | Fleishaker_2000 | not_relevant | 0 | 0 | The paper describes the general clinical pharmacokinetics of reboxetine without reporting specific effects of genetic variants on PK or PD parameters. |
| popPK | Fossa_2012 | irrelevant | 0 | 0 | The study is a preclinical cardiovascular safety pharmacology study in guinea pigs measuring blood pressure, heart rate, and norepinephrine levels, without reporting quantitative pharmacokinetic parameters (CL, V, ka) for reboxetine. |
| PD | Fossa_2012 | not_relevant | 3 | 2 | The paper describes qualitative exposure-response trends and specific fold-changes in NE levels but does not provide numeric PD parameters (e.g., EC50, Emax) or a quantitative concentration-effect curve for reboxetine. |
| PGx | Fossa_2012 | not_relevant | 0 | 0 | The study is a preclinical animal model examining chronic pharmacodynamics of reboxetine without any human genetic or pharmacogenomic analysis. |
| popPK | Grandoso_2004 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of neuronal firing rates and receptor modulation, containing no pharmacokinetic parameters such as clearance or volume. |
| PGx | Grandoso_2004 | not_relevant | 0 | 0 | The paper reports the pharmacodynamic effects of reboxetine on locus coeruleus neurons in rats, but it does not investigate or report any pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |
| popPK | Haenisch_2010 | irrelevant | 0 | 0 | The study is an in vitro investigation of hPMAT transporter inhibition (IC50 values) rather than a pharmacokinetic study reporting disposition parameters like clearance or volume for reboxetine. |
| PGx | Haenisch_2010 | not_relevant | 0 | 0 | The paper reports in vitro inhibition of hPMAT by reboxetine, not a pharmacogenomic effect on PK/PD parameters. |
| popPK | Hay_2008 | irrelevant | 0 | 0 | This is a systematic review of clinical effectiveness for bulimia nervosa, not a pharmacokinetic study, and it does not report quantitative PK parameters for reboxetine. |
| PD | Hay_2008 | not_relevant | 1 | 0 | The text is a systematic review summary that lists reboxetine as an intervention but provides no pharmacokinetic data, concentration-effect curves, or numeric PD parameters. |
| PGx | Hay_2008 | not_relevant | 0 | 0 | The paper is a systematic review of treatments for bulimia nervosa and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of reboxetine. |
| popPK | Hay_2010 | irrelevant | 0 | 0 | The paper is a clinical systematic review of treatments for bulimia nervosa and contains no pharmacokinetic data or quantitative disposition parameters for reboxetine. |
| PD | Hay_2010 | not_relevant | 1 | 0 | The paper is a systematic review of clinical outcomes for bulimia nervosa treatments and does not report any pharmacokinetic or pharmacodynamic modeling or numeric exposure-response parameters for reboxetine. |
| PGx | Hay_2010 | not_relevant | 0 | 0 | The paper is a systematic review on the treatment of bulimia nervosa and does not report pharmacogenomic effects or PK/PD parameters. |
| popPK | Hayasaka_2015 | irrelevant | 0 | 0 | The paper is a meta-analysis of dose equivalence from RCTs and contains no pharmacokinetic parameters such as clearance, volume, or half-life for reboxetine. |
| PD | Hayasaka_2015 | not_relevant | 1 | 0 | The paper reports dose equivalence ratios derived from clinical trial data but does not provide a pharmacodynamic model, concentration-effect curve, or numeric PD parameters (e.g., Emax, EC50) for reboxetine. |
| PGx | Hayasaka_2015 | not_relevant | 0 | 0 | The paper reports dose equivalences based on randomized trials but does not investigate gene variants or pharmacogenomic effects on PK/PD parameters. |
| popPK | Helland_2007 | irrelevant | 0 | 0 | no_text gate: only 81 chars of text extracted (&lt; 400) |
| PGx | Helland_2007 | not_relevant | 2 | 5 | The paper reports a drug-drug interaction (DDI) involving CYP3A4 inducers rather than a pharmacogenomic effect based on genetic variants or genotype. |
| popPK | Hodgson_2014 | irrelevant | 0 | 0 | This is a pharmacogenetic study analyzing genetic predictors of adverse drug reactions, not a pharmacokinetic study reporting quantitative disposition parameters for reboxetine. |
| PGx | Hodgson_2014 | not_relevant | 2 | 1 | The paper reports associations between genetic variants and the occurrence of adverse drug reactions (side effects), not changes in pharmacokinetic or standard pharmacodynamic parameters (e.g., Cmax, AUC, receptor affinity). |
| popPK | Italiano_2014 | irrelevant | 0 | 0 | This is a review article without original quantitative PK parameter values for reboxetine. |
| PD | Italiano_2014 | not_relevant | 0 | 0 | The provided text is only a title and does not contain the full text, data, or numeric PD parameters required to assess the relationship. |
| PGx | Italiano_2014 | not_relevant | 0 | 0 | The paper is a review of drug-drug interactions between antiepileptics and antidepressants, not a study on pharmacogenomic effects on reboxetine PK/PD. |
| PGx | Jastrzębska-Więsek_2018 | not_relevant | 0 | 0 | No gene variant/genotype/phenotype effects on reboxetine PK/PD are reported; study examines drug-drug interaction with EMD386088 in rats. |
| popPK | Kim_2025 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of evogliptin, not reboxetine. |
| PD | Kim_2025 | not_relevant | 0 | 0 | The paper reports a PD model for evogliptin, not reboxetine. |
| PGx | Kim_2025 | not_relevant | 0 | 0 | The paper studies evogliptin, not reboxetine. |
| PD | Kreiner_2019 | not_relevant | 2 | 1 | The study reports qualitative behavioral and histological improvements with a fixed dose of reboxetine but does not provide plasma/tissue concentration data or fit a dose-response curve to derive numeric PD parameters like Emax or EC50. |
| popPK | Kuhn_2007 | relevant | 6 | 0 | The study is a human pharmacokinetic study of reboxetine that calculates PK parameters, but the specific numeric values (CL, V, half-life) are not present in the provided evidence, which only contains qualitative results. |
| PGx | Kuhn_2007 | not_relevant | 4 | 2 | The study reports that reboxetine pharmacokinetics showed no correlation with CYP2D6 or CYP2C19 genotypes, indicating a lack of pharmacogenomic effect rather than reporting a specific quantitative impact. |
| popPK | Li_2012 | irrelevant | 0 | 0 | The study focuses on atomoxetine, buspirone, and novel compounds (PF-04269339, PF-03529936) in rats, not reboxetine. |
| PD | Li_2012 | not_relevant | 0 | 0 | The paper focuses on atomoxetine, buspirone, and novel compounds (PF-04269339, PF-03529936), not reboxetine. |
| PGx | Li_2012 | not_relevant | 0 | 0 | The study focuses on the PK/PD modeling of atomoxetine, buspirone, and novel NRI/5-HT1A compounds in rats, and does not mention reboxetine or any pharmacogenomic gene variants. |
| popPK | Mangas-Sanjuan_2016 | irrelevant | 0 | 0 | The study investigates axomadol, not reboxetine, and no parameters for reboxetine are reported. |
| PD | Mangas-Sanjuan_2016 | not_relevant | 0 | 0 | The paper reports PK/PD modeling for axomadol, not reboxetine. |
| PGx | Mangas-Sanjuan_2016 | not_relevant | 0 | 0 | The paper reports population PK/PD modeling of axomadol and its effects on pupil diameter and pain, with no mention of reboxetine or any genetic variants. |
| popPK | Miller_2002 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of transporter and receptor interactions, not a pharmacokinetic study. |
| PGx | Miller_2002 | not_relevant | 0 | 0 | The study examines neuropharmacological interactions (nAChR) of reboxetine in animal models and does not report pharmacogenomic effects on PK or PD parameters. |
| PD | Miziak_2022 | not_relevant | 2 | 1 | The paper is a review of pharmacodynamic interactions in animal models (mice) and does not report a formal exposure-response or dose-response model with numeric PD parameters (e.g., Emax, EC50) for reboxetine in humans or a derivable concentration-effect curve. |
| popPK | Newton_2011 | irrelevant | 0 | 0 | This is a commentary/preview on a pharmacodynamic study regarding MDMA effects, not a pharmacokinetic study reporting quantitative disposition parameters for reboxetine. |
| PD | Newton_2011 | not_relevant | 1 | 0 | The text is a brief editorial summary of a study by Hysek et al. and does not contain the full data, numeric PD parameters, or concentration-effect curves required for extraction. |
| PGx | Newton_2011 | not_relevant | 0 | 0 | The text is an editorial summary describing pharmacological interactions between reboxetine and MDMA, with no mention of gene variants, genotypes, or pharmacogenomic effects. |
| popPK | Ohman_2003 | irrelevant | 1 | 0 | The study analyzes enantiomeric ratios and concentrations but does not report quantitative disposition parameters such as clearance, volume, or half-life. |
| PD | Ohman_2003 | not_relevant | 3 | 2 | The paper reports pharmacokinetic variability and a qualitative estimation of NARI activity based on enantiomer ratios, but it does not provide a quantitative exposure-response model or numeric PD parameters (e.g., Emax, EC50) for reboxetine. |
| PGx | Ohman_2003 | not_relevant | 0 | 0 | The paper studies the pharmacokinetic variability and gender differences in reboxetine enantiomer ratios but does not report the impact of any specific gene variant or genotype on these PK/PD parameters. |
| popPK | Palleria_2020 | irrelevant | 0 | 0 | This is a narrative review discussing potential drug-drug interactions, and it does not report original quantitative pharmacokinetic parameters (such as CL, V, or T1/2) for reboxetine. |
| PD | Palleria_2020 | not_relevant | 1 | 0 | The paper is a narrative review of drug-drug interactions and contains no original data, concentration-effect curves, or numeric PD parameters for reboxetine. |
| PGx | Palleria_2020 | not_relevant | 0 | 0 | The paper reviews drug-drug interactions between statins and antidepressants, not the pharmacogenomic effects of gene variants on reboxetine's PK/PD. |
| popPK | Pellizzoni_1996 | relevant | 9 | 1 | The paper reports reboxetine PK parameters (accumulation ratio, Cmax/AUC ratios) in humans, but specific numeric values for CL, V, or t1/2 are not provided in the text. |
| PGx | Pellizzoni_1996 | not_relevant | 0 | 0 | The study investigates PK parameters in healthy volunteers and P450 enzyme induction but does not report any effects of genetic variants, genotypes, or phenotypes on reboxetine pharmacokinetics or pharmacodynamics. |
| popPK | Schreiber_2023 | irrelevant | 0 | 0 | The paper is a behavioral pharmacology study in mice examining opioid interactions with antidepressants, not a pharmacokinetic study, and contains no PK parameters for reboxetine. |
| PD | Schreiber_2023 | not_relevant | 2 | 0 | The paper describes a qualitative finding that reboxetine induced a weak antinociceptive effect with no significant opioid involvement, but it does not provide numeric dose-response parameters, concentration-effect curves, or PD model fits for reboxetine. |
| PGx | Schreiber_2023 | not_relevant | 0 | 0 | The paper reports animal studies on the interaction of reboxetine with the opioid system (antinociception), but it does not report any pharmacogenomic effects (gene variants affecting PK/PD) for reboxetine. |
| popPK | Spina_2003 | irrelevant | 0 | 0 | The paper is a review discussing metabolic drug interactions and CYP inhibition profiles, containing no quantitative pharmacokinetic parameter values for reboxetine. |
| PGx | Spina_2003 | not_relevant | 0 | 0 | The paper discusses general metabolic drug interactions and CYP inhibition by reboxetine, not pharmacogenomic effects of genetic variants on reboxetine's PK or PD. |
| popPK | Spina_2008 | irrelevant | 0 | 0 | This is a review article discussing drug interactions and does not report original quantitative population pharmacokinetic parameters (CL, V, ka, etc.) for reboxetine. |
| PGx | Spina_2008 | not_relevant | 1 | 0 | The paper reviews drug-drug interactions (CYP enzyme inhibition) with second-generation antidepressants, not pharmacogenomic effects of genetic variants on reboxetine's PK/PD parameters. |
| popPK | Spina_2012 | irrelevant | 0 | 0 | The paper is a review of drug interactions without original quantitative PK parameters for reboxetine. |
| PGx | Spina_2012 | not_relevant | 0 | 0 | The paper discusses pharmacokinetic interactions with other drugs but does not report the effect of genetic variants on the PK/PD of reboxetine. |
| PD | Szopa_2018 | not_relevant | 2 | 1 | The study reports qualitative pharmacodynamic interactions and dose-response trends for DPCPX, but does not provide numeric PD parameters (e.g., EC50, Emax) or a concentration-effect curve for reboxetine. |
| PGx | Thomas_2008 | not_relevant | 3 | 0 | Trial protocol only; no gene-variant effect on reboxetine PK/PD parameters reported. |
| popPK | Usall_2014 | irrelevant | 0 | 0 | The study is a clinical trial assessing the efficacy of reboxetine for schizophrenia symptoms and does not report any pharmacokinetic parameters. |
| PGx | Usall_2014 | not_relevant | 0 | 0 | The paper reports on the efficacy of reboxetine in treating schizophrenia and does not investigate any gene variants or genotypes. |
| popPK | Wen_2025 | irrelevant | 0 | 0 | The paper is a network meta-analysis of gastrointestinal adverse effects, not a pharmacokinetic study, and contains no PK parameters for reboxetine. |
| PD | Wen_2025 | not_relevant | 4 | 2 | The paper performs a dose-response meta-analysis for reboxetine, but the results are explicitly stated as "not statistically significant," and no numeric PD parameters (e.g., slope, Emax, specific dose-effect curve coefficients) are provided in the text to derive a relationship. |
| PGx | Wen_2025 | not_relevant | 0 | 0 | The paper is a network meta-analysis of gastrointestinal adverse events for antidepressants and does not involve pharmacogenomic analysis or gene-variant effects on PK/PD parameters for reboxetine. |
| popPK | Wienkers_1999 | irrelevant | 0 | 0 | The study is an in vitro mechanistic analysis of CYP-mediated metabolism and does not report quantitative in vivo pharmacokinetic disposition parameters (CL, V, etc.). |
| PGx | Wienkers_1999 | not_relevant | 0 | 0 | The study investigates the identity of CYP enzymes (CYP3A) responsible for reboxetine metabolism in vitro but does not report on the effect of specific gene variants or genotypes on PK/PD parameters. |
| popPK | Witt_2023 | irrelevant | 0 | 0 | The study measures serotonin levels in mice using voltammetry with reboxetine as a comparative probe, not a pharmacokinetic study of reboxetine's disposition parameters. |
| PGx | Witt_2023 | not_relevant | 0 | 0 | The paper studies the mechanism of action of antidepressants (including reboxetine) in mice but does not investigate pharmacogenomic variants or genetic differences affecting PK/PD parameters. |
| popPK | Zhou_2025 | irrelevant | 0 | 0 | This is a network meta-analysis of antidepressant efficacy and dose-response relationships, not a pharmacokinetic study, and reports no PK parameters (CL, V, etc.) for reboxetine. |
| PD | Zhou_2025 | not_relevant | 3 | 2 | The paper is a network meta-analysis that qualitatively describes dose-response trends (e.g., linear increase for reboxetine) but does not provide specific numeric PD parameters (like EC50 or Emax) or extractable concentration-effect curves for reboxetine. |
| PGx | Zhou_2025 | not_relevant | 0 | 0 | The paper is a network meta-analysis comparing antidepressant efficacy and dose-response; it does not report pharmacogenomic effects on PK or PD. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Breboxetine%5D&amp;body=Drug%3A%20reboxetine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_reboxetine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-24 05:32 UTC</sub>
