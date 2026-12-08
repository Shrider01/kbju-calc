function calculate() {
    const weight = parseFloat(document.getElementById('weight').value)
    const gender = document.querySelector('input[name="gender"]:checked').value
    const perc = parseFloat(document.getElementById('perc').value)
    const trains_in_week = parseFloat(document.getElementById('trains-in-week').value) || 0
    const train_duration = parseFloat(document.getElementById('train-duration').value) || 0
    const cardio_in_week = parseFloat(document.getElementById('cardio-in-week').value) || 0
    const cardio_duration = parseFloat(document.getElementById('cardio-duration').value) || 0
    const steps_in_day = parseFloat(document.getElementById('steps-in-day').value) || 0
    
    if (!weight || isNaN(perc)) {
        alert('Укажите вес и процент подкожного жира');
        return;
    }

    //Расчёты
    const res_lbm = (weight * (1 - perc/100))
    document.getElementById('res-lbm').textContent = res_lbm.toFixed(2)
    const res_bmr = Math.round(370 + 21.6 * res_lbm)
    document.getElementById('res-bmr').textContent = res_bmr
    const res_strength_session = Math.round(0.1 * weight * train_duration)
    document.getElementById('res-strength-session').textContent = res_strength_session
    const res_strength_day = Math.round(res_strength_session * trains_in_week / 7)
    document.getElementById('res-strength-day').textContent = res_strength_day
    const isMale = gender === 'male'
    const base_kcal_per_1000 = isMale ? 40 : 38
    const res_kcal_per_1000_steps = Math.round(base_kcal_per_1000 * (weight / 70))
    document.getElementById('res-kcal-per-1000-steps').textContent = res_kcal_per_1000_steps
    const res_steps_day = Math.round(steps_in_day * res_kcal_per_1000_steps / 1000)
    document.getElementById('res-steps-day').textContent = res_steps_day
    const res_cardio_session = Math.round(5.5 * weight * 3.5/200 * cardio_duration)
    document.getElementById('res-cardio-session').textContent = res_cardio_session
    const res_cardio_day = Math.round(res_cardio_session * cardio_in_week / 7)
    document.getElementById('res-cardio-day').textContent = res_cardio_day

    const norm_kcal = res_bmr + res_strength_day + res_steps_day + res_cardio_day
    const protein = Math.round(2 * weight)
    function calc_PFC(norm_calories) {
        
        const fat = isMale ? Math.round((norm_calories * 0.2) / 9) : Math.round((norm_calories * 0.27) / 9)
        const carbs = Math.round((norm_calories - 4 * protein - 9 * fat)/4)
        return {fat, carbs}
    }

    //Поддержка
    const norm_PFC = calc_PFC(norm_kcal)
    document.getElementById('norm-kcal').textContent = norm_kcal
    document.getElementById('norm-protein').textContent = protein
    document.getElementById('norm-fat').textContent = norm_PFC.fat
    document.getElementById('norm-carbs').textContent = norm_PFC.carbs

    //Дефицит
    const deficit_percent = document.getElementById('perc-deficit').value
    const deficit_kcal = Math.round(norm_kcal * (1 - deficit_percent/100))
    const deficit_PFC = calc_PFC(deficit_kcal)
    document.getElementById('deficit-kcal').textContent = deficit_kcal
    document.getElementById('deficit-protein').textContent = protein
    document.getElementById('deficit-fat').textContent = deficit_PFC.fat
    document.getElementById('deficit-carbs').textContent = deficit_PFC.carbs

    //Профицит
    const profit_percent = document.getElementById('perc-profit').value
    const profit_kcal = Math.round(norm_kcal * (1 + profit_percent/100))
    const profit_PFC = calc_PFC(profit_kcal)
    document.getElementById('profit-kcal').textContent = profit_kcal
    document.getElementById('profit-protein').textContent = protein
    document.getElementById('profit-fat').textContent = profit_PFC.fat
    document.getElementById('profit-carbs').textContent = profit_PFC.carbs
} 

function updateGenderContent() {
    const gender = document.querySelector('input[name="gender"]:checked')
    if (!gender) return
    const isMale = gender.value === 'male'

    document.getElementById('male-img').style.display = isMale ? 'block' : 'none'
    document.getElementById('female-img').style.display = isMale ? 'none' : 'block'

    const maleRows = document.querySelectorAll('.male-row')
    const femaleRows = document.querySelectorAll('.female-row')
    for (let i = 0; i < maleRows.length; i++) {
        maleRows[i].style.display = isMale ? 'table-row' : 'none'
    }
    for (let i = 0; i < femaleRows.length; i++) {
        femaleRows[i].style.display = isMale ? 'none' : 'table-row'
    }
}

document.getElementById('perc-deficit').addEventListener('input', calculate);
document.getElementById('perc-profit').addEventListener('input', calculate);
document.getElementById('male').addEventListener('change', updateGenderContent)
document.getElementById('female').addEventListener('change', updateGenderContent)