<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N05B&quot;,&quot;href&quot;:&quot;atc/N05B.md&quot;},{&quot;label&quot;:&quot;oxazepam&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;pd_Dingemanse_1988_PTZ_threshold&quot;,&quot;label&quot;:&quot;Dingemanse_1988 \u00b7 PTZ threshold&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_oxazepam/pd_Dingemanse_1988_PTZ_threshold.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# oxazepam

- **generic name:** oxazepam
- **ATC codes:** `N05BA04`
- **DrugBank:** [DB00842](https://go.drugbank.com/drugs/DB00842) · **PubChem:** [CID 4616](https://pubchem.ncbi.nlm.nih.gov/compound/4616)
- **molar mass:** 286.713 g/mol (C15H11ClN2O2) — DrugBank
- **groups:** approved

## About

Oxazepam is a benzodiazepine used to treat anxiety disorders and focal epilepsy. It is given orally in various forms such as tablets, capsules, and liquid solutions. The drug is widely used in clinical practice.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q412299](https://www.wikidata.org/wiki/Q412299), [Wikipedia](https://en.wikipedia.org/wiki/Oxazepam?oldid=1369619112) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| oxazepam | parent | 286.713 | C15H11ClN2O2 | DrugBank | [4616](https://pubchem.ncbi.nlm.nih.gov/compound/4616) | Dingemanse_1990, Imbert_2016, Sonne_1991 |
| N-desmethyldiazepam | metabolite | — (mass units only) | — | — | — | — |

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Sonne_1991 · CL ·/kg</text><circle cx="440.8" cy="30.0" r="4" fill="#ef6c00"><title>Sonne_1991 · CL ·/kg: 5.208 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Imbert_2016 · CL</text><circle cx="481.4" cy="46.0" r="4" fill="#ef6c00"><title>Imbert_2016 · CL: 6.8 L/h</title></circle></svg><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">10</text><line x1="365.0" y1="18" x2="365.0" y2="58" stroke="#ddd"/><text x="365.0" y="72" font-size="10" text-anchor="middle">100</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">1000</text><text x="184" y="34.0" font-size="11" text-anchor="end">Imbert_2016 · V</text><circle cx="336.8" cy="30.0" r="4" fill="#ef6c00"><title>Imbert_2016 · V: 69 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Imbert_2016 · V/F</text><circle cx="400.2" cy="46.0" r="4" fill="#ef6c00"><title>Imbert_2016 · V/F: 159 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. ·/kg: given per kg in the paper, shown for a 70 kg adult. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: model_quarantined: the record is a 2C model but reports no peripheral parameter…</sub> | [Imbert_2016_reference](drugs/drug_oxazepam/Oxazepam_Imbert2016_reference.md) | held back | 1-compartment, oral | 5 | Imbert B et al., Population Pharmacokinetics of High-Dos…, Therapeutic drug monitoring (2016) | [10.1097/FTD.0000000000000262](https://doi.org/10.1097/FTD.0000000000000262) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Sonne_1991_reference](drugs/drug_oxazepam/Oxazepam_Sonne1991_reference.md) | — | 1-compartment (no model) | 3 | Sonne J et al., Single dose pharmacokinetics and pharma…, British journal of clinical… (1991) | [10.1111/j.1365-2125.1991.tb05602.x](https://doi.org/10.1111/j.1365-2125.1991.tb05602.x) |
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Dingemanse_1988_reference](drugs/drug_oxazepam/Oxazepam_Dingemanse1988_reference.md) | — | 1-compartment (no model) | 0 | Dingemanse J et al., Pharmacokinetic modeling of the anticon…, Journal of pharmacokinetics… (1988) | [10.1007/BF01062261](https://doi.org/10.1007/BF01062261) |
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Dingemanse_1990_reference](drugs/drug_oxazepam/Oxazepam_Dingemanse1990_reference.md) | — | 1-compartment (no model) | 3 | Dingemanse J et al., Pharmacokinetic-pharmacodynamic modelli…, British journal of pharmaco… (1990) | [10.1111/j.1476-5381.1990.tb14653.x](https://doi.org/10.1111/j.1476-5381.1990.tb14653.x) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Wretlind_1977_reference](drugs/drug_oxazepam/Oxazepam_Wretlind1977_reference.md) | — | general linear (no model) | 0 | Wretlind M et al., Disposition of three benzodiazepines af…, Acta pharmacologica et toxi… (1977) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Danhof_1992_EEG](drugs/drug_oxazepam/pd_Danhof_1992_EEG.md) | amplitudes in the 12-30 Hz frequency band of the EEG ← oxazepam · direct sigmoid Emax (Hill) effect | — | Danhof M et al., Modelling of the pharmacodynamics and p…, International journal of cl… (1992) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Hara_2007_M3G_UGT](drugs/drug_oxazepam/pd_Hara_2007_M3G_UGT.md) | Morphine 3-glucuronosyltransferase activity ← Oxazepam · inhibition effect | — | Hara Y et al., Morphine glucuronosyltransferase activi…, Drug metabolism and pharmac… (2007) | [10.2133/dmpk.22.103](https://doi.org/10.2133/dmpk.22.103) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Hara_2007_M6G_UGT](drugs/drug_oxazepam/pd_Hara_2007_M6G_UGT.md) | Morphine 6-glucuronosyltransferase activity ← Oxazepam · inhibition effect | — | Hara Y et al., Morphine glucuronosyltransferase activi…, Drug metabolism and pharmac… (2007) | [10.2133/dmpk.22.103](https://doi.org/10.2133/dmpk.22.103) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Mandema_1991_EEG_effect](drugs/drug_oxazepam/pd_Mandema_1991_EEG_effect.md) | amplitudes in the 11.5 to 30 Hz frequency range ← oxazepam · direct sigmoid Emax (Hill) effect | — | Mandema JW et al., Pharmacokinetic-pharmacodynamic modelin…, The Journal of pharmacology… (1991) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Park_1990_enzyme_induction](drugs/drug_oxazepam/pd_Park_1990_enzyme_induction.md) | enzyme induction ← oxazepam · model not identified | — | Park BK et al., Assessment of enzyme induction and enzy…, Xenobiotica; the fate of fo… (1990) | [10.3109/00498259009046837](https://doi.org/10.3109/00498259009046837) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Park_1990_enzyme_inhibition](drugs/drug_oxazepam/pd_Park_1990_enzyme_inhibition.md) | enzyme inhibition ← oxazepam · inhibition effect | — | Park BK et al., Assessment of enzyme induction and enzy…, Xenobiotica; the fate of fo… (1990) | [10.3109/00498259009046837](https://doi.org/10.3109/00498259009046837) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Dingemanse_1988_PTZ_threshold](drugs/drug_oxazepam/pd_Dingemanse_1988_PTZ_threshold.md) | elevation of the serum or brain threshold concentration of PTZ ← oxazepam · direct sigmoid Emax (Hill) effect | ▶ model + simulator | Dingemanse J et al., Pharmacokinetic modeling of the anticon…, Journal of pharmacokinetics… (1988) | [10.1007/BF01062261](https://doi.org/10.1007/BF01062261) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Dingemanse_1990_seizure_threshold](drugs/drug_oxazepam/pd_Dingemanse_1990_seizure_threshold.md) | seizure threshold ← oxazepam · direct log-linear effect | model (no simulator) | Dingemanse J et al., Pharmacokinetic-pharmacodynamic modelli…, British journal of pharmaco… (1990) | [10.1111/j.1476-5381.1990.tb14653.x](https://doi.org/10.1111/j.1476-5381.1990.tb14653.x) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=oxazepam).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| distribution | blood | `ALB` binder | DrugBank actor |
| metabolism | kidney | `UGT1A9` substrate, `UGT2B7` substrate | DrugBank actor |
| metabolism | liver | `UGT1A9` substrate, `UGT2B15` substrate, `UGT2B7` substrate | DrugBank actor |
| metabolism | small intestine | `UGT2B7` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: GABRA1 (positive allosteric modulator), GABRA1 (target), TSPO (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 02:02 | 0:07 | 2/3/0 | 8/0/0 | 0/0/0 | 4,087/187 | einfracz / qwen3.8-27b | 9 | 6/3 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 147 matched, 102 returned
- **screened:** 8  ·  **relevant:** 7
- **records:** 5  ·  extracted 0  ·  needs review 2  ·  rejected 3  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abernethy_1983 | not_relevant | 0 | 0 | The study investigates the effect of oral contraceptives (an exogenous factor) on pharmacokinetics, not a genetic variant or genotype. |
| popPK | Acikgöz_2009 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic model of diazepam metabolism where oxazepam is only a metabolite, not the subject drug for PK disposition parameters. |
| PGx | Acikgöz_2009 | not_relevant | 0 | 0 | The paper studies drug-drug interactions (inducers) on diazepam metabolism in a cell model, not the effect of a genetic variant on oxazepam pharmacokinetics or pharmacodynamics. |
| popPK | Acikgöz_2012 | irrelevant | 1 | 1 | Oxazepam appears only as a metabolite of diazepam in an in vitro hepatocyte biotransformation study; no PK disposition parameters (CL, V, half-life) for oxazepam are reported, and metabolite concentrations are in figures not provided. |
| popPK | Al_2013 | irrelevant | 0 | 0 | This is an in-vitro enzymatic study on ethanol glucuronidation where oxazepam is used only as a co-administered probe for potential interactions, not for PK parameter estimation. |
| PGx | Al_2013 | not_relevant | 0 | 0 | The paper studies the glucuronidation of ethanol and interactions with other drugs, not the pharmacogenomics of oxazepam metabolism. |
| popPK | Altamura_2013 | irrelevant | 2 | 0 | The paper is a narrative review without original quantitative parameter values or specific PK data for oxazepam. |
| PGx | Altamura_2013 | not_relevant | 0 | 0 | The paper is a general review of anxiolytic pharmacokinetics and does not report specific gene-variant dependent effects on oxazepam PK/PD. |
| popPK | Ballokova_2014 | irrelevant | 0 | 0 | This is a clinical cohort study investigating the association between benzodiazepine use and falls in older patients, and it does not report any quantitative pharmacokinetic parameters (such as clearance, volume, or half-life) for oxazepam. |
| PGx | Ballokova_2014 | not_relevant | 0 | 0 | The study investigates the association between benzodiazepine use and falls in older adults but does not report on pharmacogenomic variants or their effects on the PK/PD of oxazepam. |
| popPK | Coffman_1998 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of UGT2B7 enzyme activity, using oxazepam only as a substrate probe for glucuronidation kinetics, and does not report pharmacokinetic disposition parameters (CL, V, etc.) for the drug. |
| PGx | Coffman_1998 | not_relevant | 0 | 0 | The paper reports that UGT2B7 variants react poorly with oxazepam and show no difference in glucuronidation rates, thereby excluding a pharmacogenomic effect on oxazepam pharmacokinetics. |
| popPK | Court_2002 | irrelevant | 1 | 0 | This is an in vitro mechanistic study identifying UGT isoforms for oxazepam glucuronidation, reporting enzyme kinetic parameters (Km, intrinsic clearance) rather than physiological pharmacokinetic parameters like clearance (CL), volume (V), or half-life in a whole organism. |
| popPK | Court_2004 | irrelevant | 2 | 0 | The study reports in vitro microsomal enzyme activity (pmol/min/mg protein) rather than in vivo pharmacokinetic disposition parameters like clearance, volume of distribution, or half-life. |
| popPK | Court_2005 | irrelevant | 0 | 0 | The paper is an in vitro mechanistic study on UGT enzyme probes, not a pharmacokinetic study reporting quantitative disposition parameters for oxazepam. |
| PGx | Court_2005 | not_relevant | 0 | 0 | The paper describes S-oxazepam as a probe substrate for the enzyme UGT2B15 in an in vitro methodological context, but does not report any pharmacogenomic study linking genetic variants to changes in oxazepam PK or PD parameters in humans. |
| popPK | Crevat-Pisano_1987 | irrelevant | 2 | 0 | The study focuses on diazepam pharmacokinetics during tetanus therapy; oxazepam is measured only as a minor metabolite with simple concentration levels, not as the subject of a PK model or clearance/volume estimation. |
| PGx | Crevat-Pisano_1987 | not_relevant | 0 | 0 | The paper describes PK validation in two patients without any analysis of genetic variants or genotypes. |
| popPK | Danhof_1992 | relevant | 6 | 0 | The paper describes a simultaneous PK-PD study involving oxazepam dosing, but the provided text only reports pharmacodynamic parameters (EC50, Emax) and lacks quantitative PK values like clearance or volume. |
| PGx | Danhof_1992 | not_relevant | 0 | 0 | The paper discusses PK/PD modeling of benzodiazepines including oxazepam but does not report any pharmacogenomic effects or genetic variant impacts on parameters. |
| popPK | Desai_2001 | irrelevant | 0 | 0 | The paper is a review discussing the general effect of smoking on drug clearance and mentions oxazepam only qualitatively as a drug with increased clearance in smokers, without providing any quantitative pharmacokinetic parameters or models. |
| PGx | Desai_2001 | not_relevant | 1 | 1 | The paper discusses the effect of smoking (an environmental factor) on oxazepam clearance, not the effect of a gene variant/genotype/phenotype (pharmacogenomic effect). |
| popPK | Dingemanse_1988 | relevant | 9 | 4 | The study reports the half-lives (6 and 52 min) of a two-compartment model for oxazepam, but specific clearance and volume values are not explicitly listed in the provided text. |
| PGx | Dingemanse_1988 | not_relevant | 0 | 0 | The study describes pharmacokinetic and pharmacodynamic modeling of oxazepam in rats but does not report any genetic variants or pharmacogenomic effects. |
| PGx | Dingemanse_1990 | not_relevant | 0 | 0 | The study investigates PK/PD modeling in rats without examining any genetic variants or pharmacogenomic factors. |
| popPK | Docci_2020 | relevant | 10 | 2 | The paper describes a PBPK model for oxazepam with quantitative validation metrics (1.5-fold/2-fold), but specific numeric parameter values (CL, V, Q) are not explicitly listed in the provided abstract. |
| PGx | Docci_2020 | not_relevant | 3 | 2 | The paper mentions simulating the impact of UGT2B15 polymorphisms on oxazepam, but it does not report specific quantitative PK changes or fitted effect sizes in the provided text, focusing instead on general model construction and verification. |
| popPK | Foster_1997 | irrelevant | 0 | 0 | The paper is a review of paroxetine, and oxazepam is only mentioned as a comparator in a psychomotor function study, with no oxazepam PK parameters reported. |
| PGx | Foster_1997 | not_relevant | 0 | 0 | The paper focuses on paroxetine and mentions oxazepam only as a comparator agent that was not potentiated by paroxetine; it does not report pharmacogenomic effects on oxazepam PK/PD. |
| popPK | Friedman_2009 | irrelevant | 0 | 0 | The paper is an epidemiologic evaluation of carcinogenicity risk, not a pharmacokinetic study, and oxazepam is only mentioned regarding a specific cancer association. |
| PGx | Friedman_2009 | not_relevant | 0 | 0 | The paper focuses on the epidemiologic evaluation of carcinogenicity risks and does not investigate pharmacogenomic effects on PK or PD parameters for oxazepam. |
| popPK | Greenblatt_1991 | irrelevant | 1 | 0 | This is a clinical review article discussing general principles of benzodiazepine pharmacokinetics in the elderly and does not provide original quantitative parameter values for oxazepam. |
| PGx | Greenblatt_1991 | not_relevant | 0 | 0 | The paper discusses age-related changes in pharmacokinetics and pharmacodynamics, not pharmacogenomic (genetic variant) effects. |
| popPK | Hansen_2000 | irrelevant | 0 | 0 | The study is an in-vitro metabolic investigation using CYP enzymes and cell cultures, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, ka) for oxazepam. |
| PGx | Hansen_2000 | not_relevant | 0 | 0 | The paper focuses on porcine cell cultures and CYP3A-mediated metabolism of diazepam to oxazepam, without reporting pharmacogenomic effects on oxazepam's PK/PD parameters in humans. |
| popPK | Hara_2007 | irrelevant | 0 | 0 | This is an in vitro mechanistic study investigating oxazepam as an inhibitor of morphine metabolism; it does not report pharmacokinetic parameters for oxazepam itself. |
| PGx | Hara_2007 | not_relevant | 0 | 0 | The paper investigates the inhibition of morphine metabolism by oxazepam, not the effect of a gene variant on oxazepam's own PK or PD parameters. |
| popPK | Hoogerkamp_1996 | irrelevant | 1 | 0 | The study reports pharmacodynamic parameters (EC50) rather than quantitative pharmacokinetic disposition parameters (CL, V, ka) for oxazepam. |
| PGx | Hoogerkamp_1996 | not_relevant | 0 | 0 | The paper investigates PK/PD relationships of benzodiazepines in a rat model and does not report any pharmacogenomic effects (gene variants) on oxazepam. |
| PGx | Imbert_2016 | not_relevant | 0 | 0 | The study investigates population pharmacokinetics in alcohol-dependent patients and evaluates demographic/biological covariates (e.g., weight, liver enzymes) but reports no pharmacogenomic effects on oxazepam PK parameters. |
| popPK | Kirkwood_1998 | irrelevant | 0 | 0 | The study focuses on the in-vitro metabolism of dihydrocodeine, using oxazepam only as a potential inhibitor, and does not report pharmacokinetic parameters for oxazepam itself. |
| PGx | Kirkwood_1998 | not_relevant | 0 | 0 | The study investigates the metabolism of dihydrocodeine and does not report pharmacogenomic effects on oxazepam. |
| popPK | Lahousse_2011 | irrelevant | 0 | 0 | The study focuses on the mechanisms of carcinogenesis (gene expression and mutations) in mice exposed to oxazepam, not on pharmacokinetic parameter estimation. |
| PGx | Lahousse_2011 | not_relevant | 0 | 0 | The paper describes mechanisms of liver carcinogenesis (e.g., Wnt pathway, oxidative stress) in mice exposed to oxazepam, but does not report any pharmacogenomic effect on PK/PD parameters in humans. |
| popPK | Landon_1993 | irrelevant | 0 | 0 | The study investigates psychophysiological and behavioral effects of oxazepam on anxiety, not pharmacokinetic parameters. |
| PGx | Landon_1993 | not_relevant | 0 | 0 | The paper investigates the psychophysiological effects of oxazepam on anxiety in a general population sample without any reference to genetic variants, genotypes, or pharmacogenomic analyses. |
| popPK | Latorre_1996 | irrelevant | 0 | 0 | Oxazepam is only used as premedication; the study investigates rocuronium's neuromuscular effects and cimetidine interaction, with no oxazepam PK parameters reported. |
| PGx | Latorre_1996 | not_relevant | 0 | 0 | The study investigates a drug-drug interaction (cimetidine vs. rocuronium) and does not report on pharmacogenomic effects (gene variants) on oxazepam or any other drug. |
| popPK | Latorre_1996_2 | irrelevant | 0 | 0 | Oxazepam is only a premedication agent in a study focusing on neuromuscular blocking agents (rocuronium/succinylcholine), with no PK parameters reported for oxazepam. |
| PGx | Latorre_1996_2 | not_relevant | 0 | 0 | The study compares the pharmacodynamics of rocuronium and succinylcholine, using oxazepam only as a premedication agent, and does not investigate the effect of gene variants on oxazepam's PK/PD. |
| popPK | Lattmann_2009 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on analogs of oxazepam, using oxazepam only as a synthetic building block, and contains no pharmacokinetic data. |
| PGx | Lattmann_2009 | not_relevant | 0 | 0 | The paper describes the synthesis and preclinical testing of new chemical entities where oxazepam is used only as a synthetic building block, with no mention of pharmacogenomics. |
| popPK | Liu_1995 | relevant | 6 | 3 | The study reports PK parameters for N-demethyldiazepam (the parent) in rats, with oxazepam only as a metabolite, and no specific numeric PK values (CL, V, t1/2) for oxazepam itself are provided in the evidence. |
| PGx | Liu_1995 | not_relevant | 0 | 0 | The paper reports standard pharmacokinetic parameters in rats but contains no pharmacogenomic analysis (gene variants, genotypes, or phenotypes). |
| popPK | Luk_2014 | irrelevant | 0 | 0 | The study analyzes urinary metabolite ratios (fractions) for monitoring purposes in a chronic pain population and does not report quantitative pharmacokinetic disposition parameters (e.g., clearance, volume, half-life) for oxazepam. |
| PGx | Luk_2014 | not_relevant | 0 | 0 | The paper reports the effect of drug-drug interactions (inhibitors) on metabolite fractions, not genetic variants or pharmacogenomics. |
| popPK | Luurila_1994 | irrelevant | 1 | 0 | The study focuses on temazepam, with oxazepam only mentioned as a metabolite for which no quantitative PK parameters are provided. |
| PGx | Luurila_1994 | not_relevant | 0 | 0 | The paper reports a drug-drug interaction (erythromycin and temazepam) in healthy volunteers, not a pharmacogenomic effect on oxazepam or temazepam. |
| popPK | Löscher_1981 | irrelevant | 2 | 3 | The study is on diazepam pharmacokinetics in dogs, where oxazepam is measured only as a metabolite, not as the subject drug. |
| PGx | Löscher_1981 | not_relevant | 0 | 0 | The paper describes the pharmacokinetics of diazepam in dogs but does not report any genetic variants or pharmacogenomic effects. |
| popPK | Maksay_1988 | irrelevant | 0 | 0 | The paper describes in vitro binding kinetics in rat membranes, not pharmacokinetic disposition parameters (CL, V, t1/2) in vivo. |
| PGx | Maksay_1988 | not_relevant | 0 | 0 | The paper studies in vitro binding kinetics and does not involve gene variants or genotypes. |
| popPK | Mandema_1991 | irrelevant | 3 | 0 | The study focuses on pharmacodynamic modeling (EEG effects) and reports EC50/Emax values, but does not explicitly report the primary quantitative pharmacokinetic disposition parameters (CL, V, half-life) required for the definition of relevance. |
| PGx | Mandema_1991 | not_relevant | 0 | 0 | The study investigates PK/PD relationships in rats and does not report any pharmacogenomic effects (gene variants or genotypes) on oxazepam. |
| popPK | McCallum_2021 | irrelevant | 1 | 0 | The study is an ecotoxicology investigation of oxazepam's effects on behavior and social hierarchy in fish, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, ka) or compartmental models for oxazepam. |
| PGx | McCallum_2021 | not_relevant | 0 | 0 | The study investigates the impact of social status and pollutant exposure on trout, which does not involve pharmacogenomics. |
| popPK | Mewaldt_1986 | irrelevant | 1 | 0 | The paper reports on behavioral and pharmacodynamic effects of oxazepam but provides no quantitative pharmacokinetic parameters (such as clearance, volume, or half-life) in the evidence. |
| PGx | Mewaldt_1986 | not_relevant | 0 | 0 | The study compares the pharmacodynamic profiles of diazepam and oxazepam in healthy volunteers but does not assess any genetic variants or pharmacogenomic effects. |
| popPK | Miners_1997 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of DMXAA, and oxazepam is only used as an inhibitor in an in-vitro screening assay, not as the subject drug. |
| PGx | Miners_1997 | not_relevant | 0 | 0 | The paper focuses on the pharmacokinetics of the anticancer drug DMXAA and does not report any pharmacogenomic effects on oxazepam. |
| popPK | Miskov_2005 | irrelevant | 0 | 0 | This is a retrospective clinical review of epilepsy etiology and treatment in the elderly, and oxazepam is only mentioned as a drug administered to a small subset of patients without any pharmacokinetic parameter reporting. |
| PGx | Miskov_2005 | not_relevant | 0 | 0 | The paper is a retrospective clinical analysis of epilepsy etiology and treatment in the elderly, with no data on pharmacogenomics or genetic variants. |
| popPK | Morino_1985 | irrelevant | 0 | 0 | The provided evidence is empty or contains only metadata, with no pharmacokinetic data for oxazepam. |
| PGx | Morino_1985 | not_relevant | 0 | 0 | The text is metadata for the GROBID software and contains no information about oxazepam or pharmacogenomics. |
| popPK | Morino_1986 | irrelevant | 0 | 0 | The study focuses on the receptor-mediated anticonvulsant pharmacodynamics of camazepam and its metabolites in rats, not on the quantitative population pharmacokinetic parameters (CL, V, t1/2) of oxazepam. |
| PGx | Morino_1986 | not_relevant | 0 | 0 | The paper describes a receptor-mediated pharmacodynamic model for camazepam and its metabolites in rats, focusing on mechanism of action and receptor binding, but it does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Naranjo_1995 | irrelevant | 0 | 0 | The paper is a review of geriatric psychopharmacology that mentions oxazepam only as a recommended agent for anxiety due to its metabolism by conjugation, without providing any quantitative pharmacokinetic parameter values. |
| PGx | Naranjo_1995 | not_relevant | 0 | 0 | The paper discusses age-related changes in pharmacokinetics for oxazepam in geriatric psychopharmacology, not gene variant effects. |
| popPK | Nishihara_2013 | irrelevant | 0 | 0 | The study focuses on sipoglitazar glucuronidation using in vitro systems, where oxazepam is used only as a specific substrate for UGT2B15 rather than as the subject drug for PK parameter estimation. |
| PGx | Nishihara_2013 | not_relevant | 0 | 0 | The paper investigates the pharmacogenomics of sipoglitazar, using S-oxazepam only as a reference substrate for enzyme identification, not as the primary drug of interest. |
| popPK | Oechsler_2010 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of glucuronidation inhibition where oxazepam is used as a potential inhibitor, not as the subject drug for pharmacokinetic parameter estimation. |
| PGx | Oechsler_2010 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions affecting buprenorphine and norbuprenorphine metabolism, with oxazepam acting as a potential inhibitor, not the subject of a pharmacogenomic analysis. |
| popPK | Okiyama_1987 | irrelevant | 2 | 0 | Oxazepam is a minor metabolite studied in the context of diazepam pharmacokinetics, and no specific quantitative PK parameter values for oxazepam are provided in the text. |
| PGx | Okiyama_1987 | not_relevant | 0 | 10 | The paper studies the effect of imipramine on diazepam pharmacokinetics in rats, not the effect of a gene variant on oxazepam. |
| popPK | Olivier_1998 | irrelevant | 0 | 0 | The study is a behavioral pharmacology investigation in rat pups measuring ultrasonic vocalizations and is not a pharmacokinetic study; no PK parameters are reported. |
| PGx | Olivier_1998 | not_relevant | 0 | 0 | The paper is an animal pharmacology study examining the effects of benzodiazepine receptor ligands on rat pup ultrasonic vocalizations and does not contain any pharmacogenomic data or human PK/PD parameters. |
| popPK | Pacifici_1983 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of pinazepam, not oxazepam; oxazepam is only mentioned as a glucuronated metabolite in urine without quantitative PK parameters. |
| PGx | Pacifici_1983 | not_relevant | 0 | 0 | The study investigates the pharmacokinetics of pinazepam and mentions oxazepam only as a detected metabolite, providing no data on how genetic variants affect oxazepam's PK/PD parameters. |
| popPK | Papageorgiou_2017 | irrelevant | 0 | 0 | The paper is an in-vitro functional genomics study investigating the genetic regulation of UGT2B7/2B15 enzymes using oxazepam as a substrate for enzymatic activity assays, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Papageorgiou_2017 | not_relevant | 4 | 0 | The paper reports a correlation between miRNA expression and UGT2B15 activity on S-oxazepam, but does not report a pharmacogenomic effect (gene variant/genotype) on a PK/PD parameter in humans. |
| popPK | Park_1990 | irrelevant | 1 | 0 | The paper is a review discussing methods for enzyme induction/inhibition and lists oxazepam only as a probe drug without providing specific quantitative pharmacokinetic parameter values. |
| PGx | Park_1990 | not_relevant | 0 | 0 | The paper mentions oxazepam only as a generic probe drug for enzyme assessment in a review context, without reporting any data on how genetic variants affect its PK/PD parameters. |
| popPK | Patel_1995 | irrelevant | 1 | 2 | The study is an in-vitro mechanistic investigation of enzyme kinetics (Km, Vmax) for glucuronidation, not a pharmacokinetic study reporting disposition parameters like clearance or volume of distribution. |
| PGx | Patel_1995 | not_relevant | 0 | 0 | The paper investigates the enzyme isozyme responsible for oxazepam glucuronidation and drug-drug interactions (inhibition by NSAIDs) but does not report any effects of specific gene variants (genotypes) on pharmacokinetic or pharmacodynamic parameters. |
| PGx | Reddy_2021 | not_relevant | 2 | 3 | Review of PBPK modeling of intestinal UGT metabolism; oxazepam mentioned only as a UGT substrate example, no gene variant/genotype effect on its PK reported. |
| popPK | Rushmore_2000 | irrelevant | 0 | 0 | This is an in-vitro bioreactor study focused on the synthesis of metabolites; oxazepam is a product of diazepam metabolism, not the subject of a pharmacokinetic study. |
| PGx | Rushmore_2000 | not_relevant | 0 | 0 | The paper describes a bioreactor system for synthesizing P450 metabolites, not a clinical study linking a human genotype to pharmacokinetic or pharmacodynamic parameters of oxazepam. |
| popPK | Sacre_2017 | irrelevant | 0 | 0 | The paper reports toxicodynetic time-course data (time to maximal effect) rather than pharmacokinetic disposition parameters (CL, V, ka) for oxazepam. |
| PGx | Sacre_2017 | not_relevant | 0 | 0 | The paper describes toxicodynetics (clinical time-course) of overdoses and contains no data on genetic variants affecting pharmacokinetics or pharmacodynamics. |
| popPK | Scavone_1987 | irrelevant | 1 | 0 | This is a tissue distribution study in rats where oxazepam is listed as a measured metabolite/product, but no quantitative PK parameters (CL, V, etc.) or specific concentrations for oxazepam are provided in the text. |
| PGx | Scavone_1987 | not_relevant | 0 | 0 | The study investigates the effect of age and body composition on tissue distribution in rats, not the effect of gene variants (pharmacogenomics) on PK/PD parameters. |
| popPK | Seddon_1989 | irrelevant | 0 | 0 | The study focuses on the in vitro metabolism of diazepam in hepatocytes, not the pharmacokinetic disposition parameters (CL, V, etc.) of oxazepam. |
| PGx | Seddon_1989 | not_relevant | 0 | 0 | The study focuses on comparative species differences in diazepam metabolism and does not report any pharmacogenomic (gene variant) effects on oxazepam PK/PD parameters. |
| popPK | Seddon_1989_2 | irrelevant | 0 | 0 | The study is an in vitro metabolism analysis of diazepam in monkey hepatocytes, where oxazepam is only mentioned as a metabolite, not as the subject drug for PK parameter extraction. |
| PGx | Seddon_1989_2 | not_relevant | 0 | 0 | The paper investigates the temporal stability of drug metabolism in cynomolgus monkey hepatocytes during culture and does not report on the impact of genetic variants on oxazepam pharmacokinetics or pharmacodynamics. |
| popPK | Serkland_2021 | irrelevant | 0 | 0 | The paper is a case report regarding urine drug testing duration and does not provide quantitative pharmacokinetic parameters (CL, V, ka, etc.) for oxazepam. |
| PGx | Serkland_2021 | not_relevant | 1 | 0 | The paper discusses oxazepam only as a metabolite of diazepam in the context of urine detection time, without reporting specific pharmacogenomic effects on oxazepam's own PK/PD parameters. |
| PGx | Skoda_2020 | not_relevant | 0 | 0 | Paper studies oxazepam as a CAR ligand/activator in vitro; no gene variant effect on oxazepam PK/PD parameters is reported. |
| popPK | Smink_2008 | relevant | 8 | 3 | The study fits a one-compartment model for oxazepam in humans, but the specific quantitative PK parameter values (CL, V, t1/2) are not explicitly listed in the provided text, only concentration ratios. |
| PGx | Smink_2008 | not_relevant | 0 | 0 | The study measures pharmacokinetic parameters in a small sample of subjects but does not investigate the influence of any genetic variants or genotypes on oxazepam metabolism or response. |
| PGx | Sonne_1991 | not_relevant | 0 | 0 | The study compares pharmacokinetics and pharmacodynamics between elderly and young subjects based on age, not genetic variants or genotypes, so it does not report a pharmacogenomic effect. |
| popPK | Spence_2016 | irrelevant | 0 | 0 | The study is a behavioral pharmacology experiment investigating self-administration behavior, not a pharmacokinetic study, and contains no PK parameters for oxazepam. |
| PGx | Spence_2016 | not_relevant | 0 | 0 | The study investigates the behavioral effects of oxazepam on methamphetamine self-administration in rats and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Srivastava_1999 | irrelevant | 0 | 0 | The provided text is a software metadata record for GROBID and contains no pharmacokinetic data for oxazepam. |
| PGx | Srivastava_1999 | not_relevant | 0 | 0 | The provided text is metadata from the GROBID extraction tool and does not contain scientific content regarding oxazepam or pharmacogenomics. |
| popPK | Toon_1990 | irrelevant | 2 | 0 | The paper describes an interaction study where oxazepam is a co-administered drug, and no specific quantitative PK parameter values for oxazepam are provided in the evidence. |
| PGx | Toon_1990 | not_relevant | 0 | 0 | The paper investigates a drug-drug interaction (tianeptine and oxazepam) in healthy volunteers, not the effect of a gene variant or genotype on oxazepam pharmacokinetics or pharmacodynamics. |
| popPK | Treluyer_1997 | irrelevant | 1 | 0 | The study focuses on CYP2C development and uses diazepam as a probe; oxazepam is only mentioned as a metabolite in urinary excretion data without providing quantitative PK parameters (CL, V, t1/2). |
| PGx | Treluyer_1997 | not_relevant | 0 | 0 | The paper discusses the developmental expression of CYP2C enzymes and their impact on diazepam metabolism, but it does not report pharmacogenomic effects (gene variants/genotypes) on oxazepam PK/PD parameters. |
| popPK | Turpeinen_2006 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic CYP inhibition screening assay, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, half-life) for oxazepam. |
| PGx | Turpeinen_2006 | not_relevant | 0 | 0 | The paper compares in vitro CYP inhibition assays using oxazepam as a model inhibitor, but does not report any pharmacogenomic effects on its PK or PD parameters. |
| popPK | Vrzal_2010 | irrelevant | 0 | 0 | The study investigates in vitro enzymatic induction mechanisms of benzodiazepines, not the pharmacokinetic disposition parameters of oxazepam. |
| PGx | Vrzal_2010 | not_relevant | 0 | 0 | The paper studies CYP3A4 induction by benzodiazepines but does not report pharmacogenomic effects (gene variants/genotypes) on oxazepam PK/PD parameters. |
| popPK | Walker_1989 | irrelevant | 5 | 0 | The study is a toxicodynamic/pharmacokinetic observation in rats but lacks quantitative disposition parameters like clearance, volume, or half-life. |
| PGx | Walker_1989 | not_relevant | 0 | 0 | The paper investigates the effect of a physiological disease state (hyperthyroidism) on PK/PD, not a genetic variant or genotype. |
| PGx | Wang_2020 | not_relevant | 0 | 0 | The study reports standard pharmacokinetics of diazepam metabolites in a general population without analyzing the impact of any gene variant, genotype, or phenotype on these parameters. |
| popPK | Wang_2022 | irrelevant | 2 | 3 | Oxazepam appears only as a metabolite of diazepam (as oxazepam glucuronide); oxazepam itself was never detected and no oxazepam PK parameters are reported, though OG half-life (536.44 h) is in the text. |
| popPK | Wolf_1991 | irrelevant | 0 | 0 | The paper is a review discussing physical dependence and withdrawal symptoms in benzodiazepines, mentioning oxazepam only as a comparator for half-life without providing quantitative pharmacokinetic parameter values. |
| PGx | Wolf_1991 | not_relevant | 0 | 0 | The paper discusses benzodiazepine withdrawal severity based on pharmacokinetic and pharmacodynamic properties (like half-life and potency) but does not report any gene variant or genotype influencing these parameters for oxazepam. |
| PGx | Wretlind_1977 | not_relevant | 0 | 0 | The study reports pharmacokinetic parameters in healthy volunteers without any stratification by genetic variants or genotypes. |
| popPK | Xiao_2026 | irrelevant | 1 | 3 | The study investigates the pharmacokinetics of Diazepam in zebrafish, where oxazepam is only listed as a metabolite, not the subject drug. |
| PGx | Xiao_2026 | not_relevant | 0 | 0 | The paper studies the pharmacokinetics of diazepam and its metabolites in zebrafish, reporting no gene variants, genotypes, or pharmacogenomic effects. |
| popPK | Yang_1993 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of enzyme inhibition on esterase activity, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Yang_1993 | not_relevant | 0 | 0 | The paper investigates the effect of chemical inhibitors (NaF, CoCl2) on esterase activity in rats, not genetic variants (pharmacogenomics) in humans or relevant animal models affecting drug disposition. |
| popPK | Yonkers_1992 | irrelevant | 0 | 0 | This is a general review of gender differences in psychotropic medication pharmacokinetics and does not provide quantitative disposition parameters for oxazepam. |
| PGx | Yonkers_1992 | not_relevant | 0 | 0 | The paper is a review discussing gender differences in psychotropic medications and does not report on the pharmacogenomic effects of oxazepam. |
| popPK | Yuan_1993 | irrelevant | 2 | 0 | The study uses oxazepam as a test chemical to validate a general model for dosed feed/water, and the specific quantitative PK parameters (CL, V, ka) are not explicitly listed in the provided abstract. |
| PGx | Yuan_1993 | not_relevant | 0 | 0 | The paper describes a pharmacokinetic modeling tool for toxicology studies in animals and does not report any pharmacogenomic effects or gene variant analyses. |
| popPK | Yuan_1994 | relevant | 6 | 3 | The study reports oxazepam pharmacokinetics in rodents with qualitative compartmental model description and half-life ranges, but specific numeric parameter values for clearance, volume, and intercompartmental clearance are not explicitly listed in the provided evidence. |
| PGx | Yuan_1994 | not_relevant | 0 | 10 | The study reports standard toxicokinetics in rats and mice, comparing sexes and species, but does not investigate the impact of gene variants or genotypes on PK parameters. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | The paper is an in-vitro structural and mechanistic study of the enzyme UGT2B15 using oxazepam as a substrate to determine binding energies, not a pharmacokinetic study of oxazepam disposition. |
| PGx | Zhang_2023 | not_relevant | 2 | 5 | The paper reports in vitro enzyme kinetics and binding energies for oxazepam with UGT2B15 variants, but does not report pharmacokinetic (PK) or pharmacodynamic (PD) parameters of oxazepam in a clinical or physiological context. |
| popPK | Zhou_2025 | irrelevant | 0 | 0 | The study develops nomograms to predict the genetic capacity for drug metabolism (fast/slow metabolizer status) based on clinical risk factors and does not report quantitative pharmacokinetic parameters like clearance, volume, or half-life for oxazepam. |
| PGx | Zhou_2025 | not_relevant | 0 | 0 | The study models drug metabolism based on clinical factors (BMI, liver/renal markers) rather than genetic variants or genotypes, so it does not report a pharmacogenomic effect. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Boxazepam%5D&amp;body=Drug%3A%20oxazepam%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_oxazepam%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-24 02:01 UTC</sub>
